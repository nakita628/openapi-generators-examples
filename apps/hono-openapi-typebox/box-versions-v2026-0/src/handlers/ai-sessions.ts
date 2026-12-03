import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AiSessionsSchema, ClientErrorSchema } from '../components'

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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AiSessionsSchema)) },
          },
        },
        '400': {
          description:
            'Returned with the `bad_request` code when `source` is missing, or when\n`source`, `marker`, `sort`, `direction`, or `limit` holds an unsupported\nvalue.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returned with the `insufficient_scope` code when the access token does\nnot have both the `ai.readwrite` and `root_readwrite` scopes.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '429': {
          description:
            'Returned with the `too_many_requests` code when the user has sent too\nmany requests in a given amount of time.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['AI Sessions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          source: Type.Literal('api'),
          marker: Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union(
              [Type.Literal('created_at'), Type.Literal('updated_at'), Type.Literal('name')],
              { default: 'updated_at' },
            ),
          ),
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          client_ids: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2026.0') }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returned with the `insufficient_scope` code when the access token does\nnot have both the `ai.readwrite` and `root_readwrite` scopes, or with the\n`forbidden` code when the user can read the AI session but is not\npermitted to delete it.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned with the `not_found` code when the AI session does not exist,\nis not visible to the user, was not created through the Box public API,\nor was already deleted.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '429': {
          description:
            'Returned with the `too_many_requests` code when the user has sent too\nmany requests in a given amount of time.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['AI Sessions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ai_session_id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2026.0') }))),
    (c) => { throw new Error('Not implemented') },
  )
