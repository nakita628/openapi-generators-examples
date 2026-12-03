import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  LogGroupSchema,
  LogSchema,
  LogSchemaListSchema,
  LogSchemaSchema,
  LogWithPayloadSchema,
} from '../components'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogs: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'starting_after?': 'string',
        'ending_before?': 'string',
        'subject?': 'string',
        'actor?': 'string',
        'user_id?': 'string',
        'identifier?': 'string',
        'trace_id?': type('string').and(/^[0-9a-f]{32}$/),
        'type?': 'string',
        'client_id?': 'string',
        'session_id?': 'string',
        'impersonator_user_id?': 'string',
        'ip_address?': 'string',
        'payload_filter?': type({ '[string]': 'string' }),
        'payload_fields?': 'string',
        'filter_match?': "'all' | 'any'",
        'event_time_after?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'event_time_before?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'end_user_facing_only?': 'boolean',
        'view?': "'flat' | 'grouped'",
        'group_type?': 'string[]',
        'status?': 'string[]',
      }),
    )
    .output(
      type({
        data: type(
          type(type(LogSchema).and({ object: "'log'" })).or(
            type(LogGroupSchema).and({ object: "'log_group'" }),
          ),
        )
          .array()
          .describe(
            'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
          ),
        'cursor?': type({
          'starting_after?': type('string | null').describe(
            'Cursor to fetch the next page of results.',
          ),
          'ending_before?': type('string | null').describe(
            'Cursor to fetch the previous page of results.',
          ),
          'has_next_page?': type('boolean').describe(
            'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
          ),
          'next_page_status?': type("'true' | 'false' | 'unknown'").describe(
            'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
          ),
          'retention_limit_reached?': type('boolean').describe(
            'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
          ),
          'retention_days?': type('number.integer').describe(
            "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
          ),
          'retention_floor?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
            ),
          'searched_from?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
            ),
          'searched_to?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
            ),
        }).describe('Cursor information for pagination.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsSchemas: t.procedure
    .input(type({ type: 'string' }))
    .output(LogSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsTypes: t.procedure.output(LogSchemaListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLogsGroupsGroupIdEvents: t.procedure
    .input(
      type({
        group_id: 'string',
        'started_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'starting_after?': 'string',
      }),
    )
    .output(
      type({
        data: type(
          type(type(LogSchema).and({ object: "'log'" })).or(
            type(LogGroupSchema).and({ object: "'log_group'" }),
          ),
        )
          .array()
          .describe(
            'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
          ),
        'cursor?': type({
          'starting_after?': type('string | null').describe(
            'Cursor to fetch the next page of results.',
          ),
          'ending_before?': type('string | null').describe(
            'Cursor to fetch the previous page of results.',
          ),
          'has_next_page?': type('boolean').describe(
            'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
          ),
          'next_page_status?': type("'true' | 'false' | 'unknown'").describe(
            'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
          ),
          'retention_limit_reached?': type('boolean').describe(
            'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
          ),
          'retention_days?': type('number.integer').describe(
            "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
          ),
          'retention_floor?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
            ),
          'searched_from?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
            ),
          'searched_to?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
            ),
        }).describe('Cursor information for pagination.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsEventTimeAndId: t.procedure
    .input(type({ event_time_and_id: 'string' }))
    .output(LogWithPayloadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
