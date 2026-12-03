import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsResourcesSchema,
  ObjsScopesSchema,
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

export const appsPermissionsInfoHandler = new Hono().get(
  '/apps.permissions.info',
  describeRoute({
    description: 'Returns list of permissions this app has on a team.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/apps.permissions.info',
    },
    operationId: 'apps_permissions_info',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  info: {
                    app_home: {
                      resources: { ids: ['D0C0NU1Q8', 'D0BH95DLH'] },
                      scopes: ['chat:write', 'im:history', 'im:read'],
                    },
                    channel: {
                      resources: { excluded_ids: [], ids: ['C061FA5PB'], wildcard: false },
                      scopes: ['channels:read'],
                    },
                    group: { resources: { ids: [] }, scopes: [] },
                    im: { resources: { ids: [] }, scopes: [] },
                    mpim: { resources: { ids: [] }, scopes: [] },
                    team: { resources: { ids: [] }, scopes: [] },
                  },
                  ok: true,
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    info: Type.Object({
                      app_home: Type.Object({
                        resources: Type.Optional(ObjsResourcesSchema),
                        scopes: Type.Optional(ObjsScopesSchema),
                      }),
                      channel: Type.Object({
                        resources: Type.Optional(ObjsResourcesSchema),
                        scopes: Type.Optional(ObjsScopesSchema),
                      }),
                      group: Type.Object({
                        resources: Type.Optional(ObjsResourcesSchema),
                        scopes: Type.Optional(ObjsScopesSchema),
                      }),
                      im: Type.Object({
                        resources: Type.Optional(ObjsResourcesSchema),
                        scopes: Type.Optional(ObjsScopesSchema),
                      }),
                      mpim: Type.Object({
                        resources: Type.Optional(ObjsResourcesSchema),
                        scopes: Type.Optional(ObjsScopesSchema),
                      }),
                      team: Type.Object({
                        resources: ObjsResourcesSchema,
                        scopes: ObjsScopesSchema,
                      }),
                    }),
                    ok: DefsOkTrueSchema,
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response from apps.permissions.info method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Standard success response when used with a user token',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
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
                    description: 'Schema for error response from apps.permissions.info method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Standard failure response when used with an invalid token',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['apps.permissions', 'apps'],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
