import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  LogSchema,
  LogApplicationContextSchema,
  LogBrowserContextSchema,
  LogContextSchema,
  LogDeviceContextSchema,
  LogDomainContextSchema,
  LogEnvironmentContextSchema,
  LogGroupSchema,
  LogLocationContextSchema,
  LogSchemaSchema,
  LogSchemaFieldSchema,
  LogSchemaListSchema,
  LogWithPayloadSchema,
} from '../../components/schemas'
import { LogsModel } from './model'

export const logs = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    Log: LogSchema,
    LogApplicationContext: LogApplicationContextSchema,
    LogBrowserContext: LogBrowserContextSchema,
    LogContext: LogContextSchema,
    LogDeviceContext: LogDeviceContextSchema,
    LogDomainContext: LogDomainContextSchema,
    LogEnvironmentContext: LogEnvironmentContextSchema,
    LogGroup: LogGroupSchema,
    LogLocationContext: LogLocationContextSchema,
    LogSchema: LogSchemaSchema,
    LogSchemaField: LogSchemaFieldSchema,
    LogSchemaList: LogSchemaListSchema,
    LogWithPayload: LogWithPayloadSchema,
  })
  .get('/logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: LogsModel.ListLogsQuery,
    response: {
      200: LogsModel.ListLogsResponse200,
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      422: 'ClerkErrors',
      429: 'ClerkErrors',
      503: 'ClerkErrors',
    },
    detail: {
      tags: ['Logs'],
      summary: 'List all logs',
      description:
        'Returns a list of logs for the authenticated instance.\n\nUse it to find specific events, such as one user\'s failed sign-ins or\nevery event in a trace. Narrow the search with filters and a time range\n(`event_time_after` and `event_time_before`), and stop paginating once\nyou have what you need. Syncing or exporting logs through this endpoint\nisn\'t allowed; use log drains, part of the Enterprise plan, instead.\n\nResults are paginated with cursors. The `next_page_status` field in the\ncursor object says whether more results exist:\n- `"true"`: more results are available. Pass `starting_after` to get the\n  next page.\n- `"unknown"`: to keep latency predictable, the server read only part of\n  the time range, reported as `searched_from` and `searched_to`. More\n  matches may exist in the rest of the range; pass `starting_after` to\n  keep searching.\n- `"false"`: no more results exist within the requested range.\n\nResults never go back further than the plan\'s log retention.\n`retention_floor` in the cursor object is the oldest timestamp the plan\ncan return. `retention_limit_reached` is `true` when `next_page_status`\nis `"false"` because the search ended at that floor, either because\n`event_time_after` asked for older events or because it was omitted.',
      operationId: 'ListLogs',
    },
  })
  .get('/logs/schemas', ({ query }) => { throw new Error('Not implemented') }, {
    query: LogsModel.GetLogSchemaQuery,
    response: {
      200: 'LogSchema',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      422: 'ClerkErrors',
      429: 'ClerkErrors',
    },
    detail: {
      tags: ['Logs'],
      summary: 'Retrieve the payload schema of a log event type',
      description:
        "Returns the payload schema of a log event type: which fields its\npayload carries, addressed by the dot-paths that the `payload_filter`\nand `payload_fields` parameters of the list endpoint accept.\n\n`type` accepts a concrete event type (`sign_in.completed`), a\ntrailing-`*` wildcard (`sign_in.*`), or a bare family name (`sign_in`,\nnormalized to `sign_in.*` when no concrete type matches — the\nresponse's `event_type`\nechoes the normalized form). For wildcard lookups the fields are the\nintersection across every matching event type, and `matched_event_types`\nlists what the intersection was computed over; per-type metadata\n(description, severity, docs_group) is present only for concrete types.",
      operationId: 'GetLogSchema',
    },
  })
  .get('/logs/types', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LogSchemaList', 401: 'ClerkErrors', 403: 'ClerkErrors', 429: 'ClerkErrors' },
    detail: {
      tags: ['Logs'],
      summary: 'List all log event types',
      description:
        'Returns every event type the instance can see in its logs, each with\nits payload schema, sorted by `event_type`. Each entry is the same as\nthe response of `GET /logs/schemas` for that type.\n\nUse it to discover the values that the `type` parameter of the list\nendpoint accepts, and the payload fields each one carries. The list is\nnot paginated. Event types whose logs are enabled per instance (such as\n`sms.*` and `email.*`) are listed only once enabled.',
      operationId: 'ListLogTypes',
    },
  })
  .get('/logs/groups/:group_id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LogsModel.ListLogGroupEventsParams,
    query: LogsModel.ListLogGroupEventsQuery,
    response: {
      200: LogsModel.ListLogGroupEventsResponse200,
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
      429: 'ClerkErrors',
      503: 'ClerkErrors',
    },
    detail: {
      tags: ['Logs'],
      summary: "List an event group's logs",
      description:
        'Returns the log entries of one event group past the ones a grouped\npage of `GET /logs` includes, oldest first, for loading\nmore of a group. Accepts the same event filters as listing logs, so a\nfiltered page keeps loading only matching events.',
      operationId: 'ListLogGroupEvents',
    },
  })
  .get('/logs/:event_time_and_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LogsModel.GetLogParams,
    response: {
      200: 'LogWithPayload',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      429: 'ClerkErrors',
    },
    detail: {
      tags: ['Logs'],
      summary: 'Retrieve a single log',
      description:
        'Returns a single log entry by its composite key ({event_time_ms}:{event_id}).\nUnlike the list endpoint, this returns the full payload for the event.',
      operationId: 'GetLog',
    },
  })
