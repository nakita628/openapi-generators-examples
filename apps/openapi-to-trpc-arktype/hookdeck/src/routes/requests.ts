import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttemptErrorCodesSchema,
  EventPaginatedResultSchema,
  EventStatusSchema,
  IgnoredEventPaginatedResultSchema,
  OperatorsSchema,
  RawBodySchema,
  RequestPaginatedResultSchema,
  RequestRejectionCauseSchema,
  RequestSchema,
  RetryRequestSchema,
} from '../components'

const t = initTRPC.create()

export const requestsRouter = t.router({
  getRequests: t.procedure
    .input(
      type({
        'id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Request ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Request ID'),
            ).array(),
          )
          .describe('Filter by requests IDs'),
        'status?': type("'accepted' | 'rejected'").describe('Filter by status'),
        'rejection_cause?': type(
          type(RequestRejectionCauseSchema).or(type(RequestRejectionCauseSchema).array()),
        )
          .or('null')
          .describe('Filter by rejection cause'),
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
        'verified?': type('boolean').describe('Filter by verification status'),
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
        'ignored_count?': type(type('number.integer >= 0').or(OperatorsSchema))
          .or('number.integer >= 0[]')
          .describe('Filter by count of ignored events'),
        'events_count?': type(type('number.integer >= 0').or(OperatorsSchema))
          .or('number.integer >= 0[]')
          .describe('Filter by count of events'),
        'ingested_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or(OperatorsSchema)
          .describe('Filter by event ingested date'),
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
        'include?': "'data'",
        'order_by?': type("'ingested_at' | 'created_at'").describe('Sort key'),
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
    .output(RequestPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsId: t.procedure
    .input(type({ id: type('string').describe('Request ID') }))
    .output(RequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsIdRawBody: t.procedure
    .input(type({ id: type('string').describe('Request ID') }))
    .output(RawBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestsIdRetry: t.procedure
    .input(
      type({
        id: type('string').describe('Request ID'),
        webhook_ids: type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Webhook ID'),
        )
          .array()
          .describe(
            'Subset of webhook_ids to re-run the event logic on. Useful to retry only specific ignored_events',
          ),
      }),
    )
    .output(RetryRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsIdEvents: t.procedure
    .input(
      type({
        id: type('string').describe('Request ID'),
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
  getRequestsIdIgnoredEvents: t.procedure
    .input(
      type({
        id: type('string').describe('Request ID'),
        'order_by?': type("'created_at'")
          .or(type("'created_at'[]").and(type('unknown[] == 2')))
          .describe('Sort key(s)'),
        'dir?': type("'asc' | 'desc'")
          .or(type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')))
          .describe('Sort direction(s)'),
        'limit?': type('number.integer >= 0 & number.integer <= 255').describe('Result set size'),
        'next?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the next set of results'),
        'prev?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the previous set of results'),
      }),
    )
    .output(IgnoredEventPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
