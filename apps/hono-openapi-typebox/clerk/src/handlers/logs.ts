import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClerkErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          starting_after: Type.Optional(Type.String()),
          ending_before: Type.Optional(Type.String()),
          subject: Type.Optional(Type.String()),
          actor: Type.Optional(Type.String()),
          user_id: Type.Optional(Type.String({ examples: ['user_2abcDEF'] })),
          identifier: Type.Optional(Type.String({ examples: ['ana@example.com'] })),
          trace_id: Type.Optional(
            Type.String({
              pattern: '^[0-9a-f]{32}$',
              examples: ['1234567890abcdef1234567890abcdef'],
            }),
          ),
          type: Type.Optional(Type.String()),
          client_id: Type.Optional(Type.String()),
          session_id: Type.Optional(Type.String({ examples: ['sess_2abcDEF'] })),
          impersonator_user_id: Type.Optional(Type.String()),
          ip_address: Type.Optional(Type.String()),
          payload_filter: Type.Optional(Type.Record(Type.String(), Type.String())),
          payload_fields: Type.Optional(Type.String()),
          filter_match: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('any')], { default: 'all' }),
          ),
          event_time_after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          event_time_before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          end_user_facing_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          view: Type.Optional(
            Type.Union([Type.Literal('flat'), Type.Literal('grouped')], { default: 'grouped' }),
          ),
          group_type: Type.Optional(Type.Array(Type.String())),
          status: Type.Optional(Type.Array(Type.String())),
        }),
      ),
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
      toStandardSchemaV1(Type.Object({ type: Type.String({ examples: ['sign_in.*'] }) })),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClerkErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ group_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          started_at: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          starting_after: Type.Optional(Type.String()),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          event_time_and_id: Type.String({
            examples: ['1776207110588:019d8e31-a1bc-7e07-9347-0fd20b25c475'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
