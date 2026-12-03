import { t, type UnwrapSchema } from 'elysia'
import { LogSchema, LogGroupSchema } from '../../components/schemas'

export const LogsModel = {
  ListLogsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
    subject: t.Optional(t.String()),
    actor: t.Optional(t.String()),
    user_id: t.Optional(t.String({ example: 'user_2abcDEF' })),
    identifier: t.Optional(t.String({ example: 'ana@example.com' })),
    trace_id: t.Optional(
      t.String({ pattern: '^[0-9a-f]{32}$', example: '1234567890abcdef1234567890abcdef' }),
    ),
    type: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    session_id: t.Optional(t.String({ example: 'sess_2abcDEF' })),
    impersonator_user_id: t.Optional(t.String()),
    ip_address: t.Optional(t.String()),
    payload_filter: t.Optional(t.Record(t.String(), t.String())),
    payload_fields: t.Optional(t.String()),
    filter_match: t.Optional(t.UnionEnum(['all', 'any'], { default: 'all' })),
    event_time_after: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1705315800000 }),
    ),
    event_time_before: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1705319400000 }),
    ),
    end_user_facing_only: t.Optional(t.Boolean()),
    view: t.Optional(t.UnionEnum(['flat', 'grouped'], { default: 'grouped' })),
    group_type: t.Optional(t.Array(t.String())),
    status: t.Optional(t.Array(t.String())),
  }),
  ListLogsResponse200: t.Object({
    data: t.Array(t.Union([LogSchema, LogGroupSchema]), {
      description:
        'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
    }),
    cursor: t.Optional(
      t.Object(
        {
          starting_after: t.Optional(
            t.Union([
              t.String({ description: 'Cursor to fetch the next page of results.' }),
              t.Null(),
            ]),
          ),
          ending_before: t.Optional(
            t.Union([
              t.String({ description: 'Cursor to fetch the previous page of results.' }),
              t.Null(),
            ]),
          ),
          has_next_page: t.Optional(
            t.Boolean({
              description:
                'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
            }),
          ),
          next_page_status: t.Optional(
            t.UnionEnum(['true', 'false', 'unknown'], {
              description:
                'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
              default: undefined,
            }),
          ),
          retention_limit_reached: t.Optional(
            t.Boolean({
              description:
                'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
            }),
          ),
          retention_days: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
            }),
          ),
          retention_floor: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
            }),
          ),
          searched_from: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
            }),
          ),
          searched_to: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
            }),
          ),
        },
        { description: 'Cursor information for pagination.' },
      ),
    ),
  }),
  GetLogSchemaQuery: t.Object({ type: t.String({ example: 'sign_in.*' }) }),
  ListLogGroupEventsParams: t.Object({ group_id: t.String() }),
  ListLogGroupEventsQuery: t.Object({
    started_at: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    starting_after: t.Optional(t.String()),
  }),
  ListLogGroupEventsResponse200: t.Object({
    data: t.Array(t.Union([LogSchema, LogGroupSchema]), {
      description:
        'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
    }),
    cursor: t.Optional(
      t.Object(
        {
          starting_after: t.Optional(
            t.Union([
              t.String({ description: 'Cursor to fetch the next page of results.' }),
              t.Null(),
            ]),
          ),
          ending_before: t.Optional(
            t.Union([
              t.String({ description: 'Cursor to fetch the previous page of results.' }),
              t.Null(),
            ]),
          ),
          has_next_page: t.Optional(
            t.Boolean({
              description:
                'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
            }),
          ),
          next_page_status: t.Optional(
            t.UnionEnum(['true', 'false', 'unknown'], {
              description:
                'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
              default: undefined,
            }),
          ),
          retention_limit_reached: t.Optional(
            t.Boolean({
              description:
                'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
            }),
          ),
          retention_days: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
            }),
          ),
          retention_floor: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
            }),
          ),
          searched_from: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
            }),
          ),
          searched_to: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
            }),
          ),
        },
        { description: 'Cursor information for pagination.' },
      ),
    ),
  }),
  GetLogParams: t.Object({
    event_time_and_id: t.String({ example: '1776207110588:019d8e31-a1bc-7e07-9347-0fd20b25c475' }),
  }),
} as const

export type LogsModel = { [k in keyof typeof LogsModel]: UnwrapSchema<(typeof LogsModel)[k]> }
