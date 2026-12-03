import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttemptErrorCodesSchema,
  EventPaginatedResultSchema,
  EventSchema,
  EventStatusSchema,
  OperatorsSchema,
  RawBodySchema,
  RetriedEventSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      type({
        'id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Event ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Event ID'),
            ).array(),
          )
          .describe('Filter by event IDs'),
        'status?': type(EventStatusSchema)
          .or(type(EventStatusSchema).array())
          .describe('Lifecyle status of the event'),
        'webhook_id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Webhook ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Webhook ID'),
            ).array(),
          )
          .describe('Filter by webhook connection IDs'),
        'destination_id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Destination ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Destination ID'),
            ).array(),
          )
          .describe('Filter by destination IDs'),
        'source_id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Source ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Source ID'),
            ).array(),
          )
          .describe('Filter by source IDs'),
        'attempts?': type('number.integer >= 0')
          .or(OperatorsSchema)
          .describe('Filter by number of attempts'),
        'response_status?': type(
          type(type('number.integer >= 200 & number.integer <= 600').or(OperatorsSchema)).or(
            type('number.integer >= 200 & number.integer <= 600').array(),
          ),
        )
          .or('null')
          .describe('Filter by HTTP response status code'),
        'successful_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or(OperatorsSchema),
        )
          .or('null')
          .describe('Filter by `successful_at` date using a date operator'),
        'created_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or(OperatorsSchema)
          .describe('Filter by `created_at` date using a date operator'),
        'error_code?': type(AttemptErrorCodesSchema)
          .or(type(AttemptErrorCodesSchema).array())
          .describe('Filter by error code code'),
        'cli_id?': type(
          type(type('string').or(type({ 'any?': 'boolean', 'all?': 'boolean', '+': 'reject' }))).or(
            'string[]',
          ),
        )
          .or('null')
          .describe('Filter by CLI IDs. `?[any]=true` operator for any CLI.'),
        'last_attempt_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or(OperatorsSchema),
        )
          .or('null')
          .describe('Filter by `last_attempt_at` date using a date operator'),
        'search_term?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .describe(
            'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
          ),
        'headers?': type('string')
          .or(type({ '+': 'reject' }))
          .describe('URL Encoded string of the JSON to match to the data headers'),
        'body?': type('string')
          .or(type({ '+': 'reject' }))
          .describe('URL Encoded string of the JSON to match to the data body'),
        'parsed_query?': type('string')
          .or(type({ '+': 'reject' }))
          .describe(
            'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
          ),
        'path?': type('string').describe(
          'URL Encoded string of the value to match partially to the path',
        ),
        'cli_user_id?': 'string | string[] | null',
        'issue_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          ).array(),
        ),
        'event_data_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          ).array(),
        ),
        'bulk_retry_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          ).array(),
        ),
        'include?': type("'data'").describe('Include the data object in the event model'),
        'order_by?': type("'last_attempt_at' | 'created_at'").describe('Sort key'),
        'dir?': type("'asc' | 'desc'").describe('Sort direction'),
        'limit?': type('number.integer >= 0 & number.integer <= 255').describe('Result set size'),
        'next?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the next set of results'),
        'prev?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the previous set of results'),
      }),
    )
    .output(EventPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsId: t.procedure
    .input(type({ id: type('string').describe('Event ID') }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsIdRawBody: t.procedure
    .input(type({ id: type('string').describe('Event ID') }))
    .output(RawBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsIdRetry: t.procedure
    .input(type({ id: type('string').describe('Event ID') }))
    .output(RetriedEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsIdMute: t.procedure
    .input(type({ id: type('string').describe('Event ID') }))
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
