import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttemptErrorCodesSchema,
  BatchOperationPaginatedResultSchema,
  BatchOperationSchema,
  EventStatusSchema,
  OperatorsSchema,
  RequestRejectionCauseSchema,
} from '../components'

const t = initTRPC.create()

export const bulkRouter = t.router({
  getBulkEventsRetry: t.procedure
    .input(
      type({
        'cancelled_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by date the bulk retry was cancelled'),
        'completed_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by date the bulk retry completed'),
        'created_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by date the bulk retry was created'),
        'id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Bulk retry ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Bulk retry ID'),
            ).array(),
          )
          .describe('Filter by bulk retry IDs'),
        'query?': type({
          'id?': type(
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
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
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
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
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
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
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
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
            type(
              type('string').or(type({ 'any?': 'boolean', 'all?': 'boolean', '+': 'reject' })),
            ).or('string[]'),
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
          '+': 'reject',
        }).describe(
          'Filter for events to be included in the bulk retry, use query parameters of [Event](#events)',
        ),
        'query_partial_match?': type('boolean').describe(
          'Allow partial filter match on query property',
        ),
        'in_progress?': type('boolean').describe(
          'Indicates if the bulk retry is currently in progress',
        ),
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
    .output(BatchOperationPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkEventsRetry: t.procedure
    .input(
      type({
        'query?': type({
          'id?': type(
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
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
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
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
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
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
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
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
            type(
              type('string').or(type({ 'any?': 'boolean', 'all?': 'boolean', '+': 'reject' })),
            ).or('string[]'),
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
          '+': 'reject',
        }).describe('Filter properties for the events to be included in the bulk retry'),
        '+': 'reject',
      }),
    )
    .output(BatchOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkEventsRetryPlan: t.procedure
    .input(
      type({
        'query?': type({
          'id?': type(
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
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
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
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
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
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
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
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
            type(
              type('string').or(type({ 'any?': 'boolean', 'all?': 'boolean', '+': 'reject' })),
            ).or('string[]'),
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
          '+': 'reject',
        }).describe('Filter properties for the events to be included in the bulk retry'),
      }),
    )
    .output(
      type({
        'estimated_batch?': type('number.integer | null').describe(
          'Number of batches required to complete the bulk retry',
        ),
        'estimated_count?': type('number.integer | null').describe(
          'Number of estimated events to be retried',
        ),
        'progress?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe('Progression of the batch operations, values 0 - 1'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkEventsRetryId: t.procedure
    .input(type({ id: type('string').describe('Bulk retry ID') }))
    .output(BatchOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkEventsRetryIdCancel: t.procedure
    .input(type({ id: type('string').describe('Bulk retry ID') }))
    .output(BatchOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkIgnoredEventsRetry: t.procedure
    .input(
      type({
        'cancelled_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by date the bulk retry was cancelled'),
        'completed_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by date the bulk retry completed'),
        'created_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by date the bulk retry was created'),
        'id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Bulk retry ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Bulk retry ID'),
            ).array(),
          )
          .describe('Filter by bulk retry IDs'),
        'query?': type({
          'cause?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          )
            .or(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            )
            .describe('The cause of the ignored event'),
          'webhook_id?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          )
            .or(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            )
            .describe('Connection ID of the ignored event'),
          'transformation_id?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe(
              'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
            ),
          '+': 'reject',
        }).describe('Filter by the bulk retry ignored event query object'),
        'query_partial_match?': type('boolean').describe(
          'Allow partial filter match on query property',
        ),
        'in_progress?': type('boolean').describe(
          'Indicates if the bulk retry is currently in progress',
        ),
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
    .output(BatchOperationPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkIgnoredEventsRetry: t.procedure
    .input(
      type({
        'query?': type({
          'cause?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          )
            .or(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            )
            .describe('The cause of the ignored event'),
          'webhook_id?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          )
            .or(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            )
            .describe('Connection ID of the ignored event'),
          'transformation_id?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe(
              'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
            ),
          '+': 'reject',
        }).describe('Filter by the bulk retry ignored event query object'),
        '+': 'reject',
      }),
    )
    .output(BatchOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkIgnoredEventsRetryPlan: t.procedure
    .input(
      type({
        'query?': type({
          'cause?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          )
            .or(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            )
            .describe('The cause of the ignored event'),
          'webhook_id?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          )
            .or(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            )
            .describe('Connection ID of the ignored event'),
          'transformation_id?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe(
              'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
            ),
          '+': 'reject',
        }).describe('Filter by the bulk retry ignored event query object'),
      }),
    )
    .output(
      type({
        'estimated_batch?': type('number.integer | null').describe(
          'Number of batches required to complete the bulk retry',
        ),
        'estimated_count?': type('number.integer | null').describe(
          'Number of estimated events to be retried',
        ),
        'progress?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe('Progression of the batch operations, values 0 - 1'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkIgnoredEventsRetryId: t.procedure
    .input(type({ id: type('string').describe('Bulk retry ID') }))
    .output(BatchOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkIgnoredEventsRetryIdCancel: t.procedure
    .input(type({ id: type('string').describe('Bulk retry ID') }))
    .output(BatchOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkRequestsRetry: t.procedure
    .input(
      type({
        'cancelled_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by date the bulk retry was cancelled'),
        'completed_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by date the bulk retry completed'),
        'created_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by date the bulk retry was created'),
        'id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Bulk retry ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Bulk retry ID'),
            ).array(),
          )
          .describe('Filter by bulk retry IDs'),
        'in_progress?': type('boolean').describe(
          'Indicates if the bulk retry is currently in progress',
        ),
        'query?': type({
          'id?': type(
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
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
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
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
          '+': 'reject',
        }).describe(
          'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
        ),
        'query_partial_match?': type('boolean').describe(
          'Allow partial filter match on query property',
        ),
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
    .output(BatchOperationPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkRequestsRetry: t.procedure
    .input(
      type({
        'query?': type({
          'id?': type(
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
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
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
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
          '+': 'reject',
        }).describe(
          'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
        ),
        '+': 'reject',
      }),
    )
    .output(BatchOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkRequestsRetryPlan: t.procedure
    .input(
      type({
        'query?': type({
          'id?': type(
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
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
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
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
          '+': 'reject',
        }).describe(
          'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
        ),
      }),
    )
    .output(
      type({
        'estimated_batch?': type('number.integer | null').describe(
          'Number of batches required to complete the bulk retry',
        ),
        'estimated_count?': type('number.integer | null').describe(
          'Number of estimated events to be retried',
        ),
        'progress?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe('Progression of the batch operations, values 0 - 1'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkRequestsRetryId: t.procedure
    .input(type({ id: type('string').describe('Bulk retry ID') }))
    .output(BatchOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkRequestsRetryIdCancel: t.procedure
    .input(type({ id: type('string').describe('Bulk retry ID') }))
    .output(BatchOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
