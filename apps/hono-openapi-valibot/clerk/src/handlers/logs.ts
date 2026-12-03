import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        starting_after: v.optional(v.string()),
        ending_before: v.optional(v.string()),
        subject: v.optional(v.string()),
        actor: v.optional(v.string()),
        user_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user_2abcDEF'] }))),
        identifier: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ana@example.com'] }))),
        trace_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
            v.metadata({ examples: ['1234567890abcdef1234567890abcdef'] }),
          ),
        ),
        type: v.optional(v.string()),
        client_id: v.optional(v.string()),
        session_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['sess_2abcDEF'] }))),
        impersonator_user_id: v.optional(v.string()),
        ip_address: v.optional(v.string()),
        payload_filter: v.optional(v.record(v.string(), v.string())),
        payload_fields: v.optional(v.string()),
        filter_match: v.optional(v.picklist(['all', 'any']), 'all'),
        event_time_after: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1705315800000] }),
          ),
        ),
        event_time_before: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1705319400000] }),
          ),
        ),
        end_user_facing_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        view: v.optional(v.picklist(['flat', 'grouped']), 'grouped'),
        group_type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
    validator(
      'query',
      v.object({ type: v.pipe(v.string(), v.metadata({ examples: ['sign_in.*'] })) }),
    ),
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
    validator('param', v.object({ group_id: v.string() })),
    validator(
      'query',
      v.object({
        started_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        starting_after: v.optional(v.string()),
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
      v.object({
        event_time_and_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['1776207110588:019d8e31-a1bc-7e07-9347-0fd20b25c475'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
