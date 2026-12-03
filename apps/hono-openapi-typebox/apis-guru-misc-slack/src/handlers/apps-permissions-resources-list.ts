import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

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

export const appsPermissionsResourcesListHandler = new Hono().get(
  '/apps.permissions.resources.list',
  describeRoute({
    description: 'Returns list of resource grants this app has on a team.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/apps.permissions.resources.list',
    },
    operationId: 'apps_permissions_resources_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  resources: [
                    { id: 'T0DES3UAN', type: 'team' },
                    { id: 'D024BFF1M', type: 'app_home' },
                    { id: 'C024BE91L', type: 'channel' },
                  ],
                  response_metadata: { next_cursor: 'dGVhbTpDMUg5UkVTR0w=' },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    ok: DefsOkTrueSchema,
                    resources: Type.Array(
                      Type.Object({
                        id: Type.Optional(Type.String()),
                        type: Type.Optional(Type.String()),
                      }),
                    ),
                    response_metadata: Type.Optional(
                      Type.Object({ next_cursor: Type.String() }, { additionalProperties: false }),
                    ),
                  },
                  {
                    description:
                      'Schema for successful response apps.permissions.resources.list method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical successful paginated response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_cursor', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('invalid_cursor'),
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactive'),
                      Type.Literal('token_revoked'),
                      Type.Literal('no_permission'),
                      Type.Literal('org_login_required'),
                      Type.Literal('user_is_bot'),
                      Type.Literal('invalid_arg_name'),
                      Type.Literal('invalid_array_arg'),
                      Type.Literal('invalid_charset'),
                      Type.Literal('invalid_form_data'),
                      Type.Literal('invalid_post_type'),
                      Type.Literal('missing_post_type'),
                      Type.Literal('team_added_to_org'),
                      Type.Literal('invalid_json'),
                      Type.Literal('json_not_object'),
                      Type.Literal('request_timeout'),
                      Type.Literal('upgrade_required'),
                      Type.Literal('fatal_error'),
                    ]),
                    ok: DefsOkFalseSchema,
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Schema for error response from apps.permissions.resources.list method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['apps.permissions.resources', 'apps'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        token: Type.String(),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
