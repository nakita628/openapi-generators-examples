import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AiSessionsSchema, ClientErrorSchema } from '../components'

export const aiSessionsHandler = new Hono()
  .get(
    '/ai_sessions',
    describeRoute({
      operationId: 'get_ai_sessions_v2026.0',
      summary: 'List AI sessions',
      description:
        'Returns a marker-paginated list of the AI sessions that the authenticated\nuser can read and that were created through the Box public API. Entries are\nordered by `sort` and `direction`, defaulting to `updated_at` descending so\nthe most recently active session appears first.\n\nThe access token must have both the `ai.readwrite` and `root_readwrite`\nscopes.\n\nA page may contain fewer than `limit` entries while further pages remain.\nTreat a non-null `next_marker` as the only signal that more results exist.',
      responses: {
        '200': {
          description: 'Returns a paginated list of AI sessions.',
          content: { 'application/json': { schema: resolver(AiSessionsSchema) } },
        },
        '400': {
          description:
            'Returned with the `bad_request` code when `source` is missing, or when\n`source`, `marker`, `sort`, `direction`, or `limit` holds an unsupported\nvalue.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'Returned with the `insufficient_scope` code when the access token does\nnot have both the `ai.readwrite` and `root_readwrite` scopes.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '429': {
          description:
            'Returned with the `too_many_requests` code when the user has sent too\nmany requests in a given amount of time.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['AI Sessions'],
    }),
    validator(
      'query',
      v.object({
        source: v.literal('api'),
        marker: v.optional(v.string()),
        sort: v.optional(v.picklist(['created_at', 'updated_at', 'name']), 'updated_at'),
        direction: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        client_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai_sessions/:ai_session_id',
    describeRoute({
      operationId: 'delete_ai_sessions_id_v2026.0',
      summary: 'Delete AI session',
      description:
        "Deletes an AI session created through the Box public API, together with its\nagent tasks. The session's agent-generated files and uploaded files are\nmoved to the trash. Files attached as sources from elsewhere in Box are not\naffected. Deleting a session does not stop a running task or notify the\nagent.\n\nThe access token must have both the `ai.readwrite` and `root_readwrite`\nscopes.",
      responses: {
        '204': {
          description: 'Returns an empty response when the AI session was successfully deleted.',
        },
        '400': {
          description:
            'Returned with the `bad_request` code when `ai_session_id` is empty or\nmalformed.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'Returned with the `insufficient_scope` code when the access token does\nnot have both the `ai.readwrite` and `root_readwrite` scopes, or with the\n`forbidden` code when the user can read the AI session but is not\npermitted to delete it.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returned with the `not_found` code when the AI session does not exist,\nis not visible to the user, was not created through the Box public API,\nor was already deleted.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '429': {
          description:
            'Returned with the `too_many_requests` code when the user has sent too\nmany requests in a given amount of time.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['AI Sessions'],
    }),
    validator('param', v.object({ ai_session_id: v.string() })),
    validator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
