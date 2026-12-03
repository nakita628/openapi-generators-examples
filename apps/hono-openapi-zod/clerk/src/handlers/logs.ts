import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClerkErrorsSchema,
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  AuthorizationInvalidResponse,
  TooManyRequestsResponse,
  LogListResponse,
  LogSchemaResponse,
  LogTypeListResponse,
  LogReadResponse,
} from '../components'

export const logsHandler = new Hono()
  .get(
    '/logs',
    describeRoute({
      operationId: 'ListLogs',
      tags: ['Logs'],
      summary: 'List all logs',
      description:
        'Returns a list of logs for the authenticated instance.\n\nUse it to find specific events, such as one user\'s failed sign-ins or\nevery event in a trace. Narrow the search with filters and a time range\n(`event_time_after` and `event_time_before`), and stop paginating once\nyou have what you need. Syncing or exporting logs through this endpoint\nisn\'t allowed; use log drains, part of the Enterprise plan, instead.\n\nResults are paginated with cursors. The `next_page_status` field in the\ncursor object says whether more results exist:\n- `"true"`: more results are available. Pass `starting_after` to get the\n  next page.\n- `"unknown"`: to keep latency predictable, the server read only part of\n  the time range, reported as `searched_from` and `searched_to`. More\n  matches may exist in the rest of the range; pass `starting_after` to\n  keep searching.\n- `"false"`: no more results exist within the requested range.\n\nResults never go back further than the plan\'s log retention.\n`retention_floor` in the cursor object is the oldest timestamp the plan\ncan return. `retention_limit_reached` is `true` when `next_page_status`\nis `"false"` because the search ended at that floor, either because\n`event_time_after` asked for older events or because it was omitted.',
      responses: {
        '200': LogListResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '422': UnprocessableEntityResponse,
        '429': TooManyRequestsResponse,
        '503': {
          description: 'Application log storage is not configured or is temporarily unavailable.',
          content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        starting_after: z.string().exactOptional(),
        ending_before: z.string().exactOptional(),
        subject: z.string().exactOptional(),
        actor: z.string().exactOptional(),
        user_id: z
          .string()
          .meta({ examples: ['user_2abcDEF'] })
          .exactOptional(),
        identifier: z
          .string()
          .meta({ examples: ['ana@example.com'] })
          .exactOptional(),
        trace_id: z
          .string()
          .regex(/^[0-9a-f]{32}$/)
          .meta({ examples: ['1234567890abcdef1234567890abcdef'] })
          .exactOptional(),
        type: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        session_id: z
          .string()
          .meta({ examples: ['sess_2abcDEF'] })
          .exactOptional(),
        impersonator_user_id: z.string().exactOptional(),
        ip_address: z.string().exactOptional(),
        payload_filter: z.record(z.string(), z.string()).exactOptional(),
        payload_fields: z.string().exactOptional(),
        filter_match: z.enum(['all', 'any']).default('all').exactOptional(),
        event_time_after: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1705315800000] })
          .exactOptional(),
        event_time_before: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1705319400000] })
          .exactOptional(),
        end_user_facing_only: z.stringbool().exactOptional(),
        view: z.enum(['flat', 'grouped']).default('grouped').exactOptional(),
        group_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/schemas',
    describeRoute({
      operationId: 'GetLogSchema',
      tags: ['Logs'],
      summary: 'Retrieve the payload schema of a log event type',
      description:
        "Returns the payload schema of a log event type: which fields its\npayload carries, addressed by the dot-paths that the `payload_filter`\nand `payload_fields` parameters of the list endpoint accept.\n\n`type` accepts a concrete event type (`sign_in.completed`), a\ntrailing-`*` wildcard (`sign_in.*`), or a bare family name (`sign_in`,\nnormalized to `sign_in.*` when no concrete type matches — the\nresponse's `event_type`\nechoes the normalized form). For wildcard lookups the fields are the\nintersection across every matching event type, and `matched_event_types`\nlists what the intersection was computed over; per-type metadata\n(description, severity, docs_group) is present only for concrete types.",
      responses: {
        '200': LogSchemaResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '422': UnprocessableEntityResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('query', z.object({ type: z.string().meta({ examples: ['sign_in.*'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/types',
    describeRoute({
      operationId: 'ListLogTypes',
      tags: ['Logs'],
      summary: 'List all log event types',
      description:
        'Returns every event type the instance can see in its logs, each with\nits payload schema, sorted by `event_type`. Each entry is the same as\nthe response of `GET /logs/schemas` for that type.\n\nUse it to discover the values that the `type` parameter of the list\nendpoint accepts, and the payload fields each one carries. The list is\nnot paginated. Event types whose logs are enabled per instance (such as\n`sms.*` and `email.*`) are listed only once enabled.',
      responses: {
        '200': LogTypeListResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/groups/:group_id/events',
    describeRoute({
      operationId: 'ListLogGroupEvents',
      tags: ['Logs'],
      summary: "List an event group's logs",
      description:
        'Returns the log entries of one event group past the ones a grouped\npage of `GET /logs` includes, oldest first, for loading\nmore of a group. Accepts the same event filters as listing logs, so a\nfiltered page keeps loading only matching events.',
      responses: {
        '200': LogListResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
        '429': TooManyRequestsResponse,
        '503': {
          description: 'Application log storage is not configured or is temporarily unavailable.',
          content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
        },
      },
    }),
    validator('param', z.object({ group_id: z.string() })),
    validator(
      'query',
      z.object({
        started_at: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        starting_after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:event_time_and_id',
    describeRoute({
      operationId: 'GetLog',
      tags: ['Logs'],
      summary: 'Retrieve a single log',
      description:
        'Returns a single log entry by its composite key ({event_time_ms}:{event_id}).\nUnlike the list endpoint, this returns the full payload for the event.',
      responses: {
        '200': LogReadResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      z.object({
        event_time_and_id: z
          .string()
          .meta({ examples: ['1776207110588:019d8e31-a1bc-7e07-9347-0fd20b25c475'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
