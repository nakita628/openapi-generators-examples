import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        source: z.literal('api'),
        marker: z.string().exactOptional(),
        sort: z.enum(['created_at', 'updated_at', 'name']).default('updated_at').exactOptional(),
        direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(100)
          .exactOptional(),
        client_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'box-version': z.literal('2026.0') })),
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
    validator('param', z.object({ ai_session_id: z.string() })),
    validator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
