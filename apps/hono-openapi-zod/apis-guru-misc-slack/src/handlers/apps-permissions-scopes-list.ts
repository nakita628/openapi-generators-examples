import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsScopesSchema } from '../components'

export const appsPermissionsScopesListHandler = new Hono().get(
  '/apps.permissions.scopes.list',
  describeRoute({
    description: 'Returns list of scopes this app has on a team.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/apps.permissions.scopes.list',
    },
    operationId: 'apps_permissions_scopes_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  scopes: {
                    app_home: ['chat:write', 'im:history', 'im:read'],
                    channel: ['channels:history', 'chat:write'],
                    group: ['chat:write'],
                    im: ['chat:write'],
                    mpim: ['chat:write'],
                    team: ['users:read'],
                    user: [],
                  },
                },
              },
            },
            schema: resolver(
              z
                .looseObject({
                  ok: DefsOkTrueSchema,
                  scopes: z.looseObject({
                    app_home: ObjsScopesSchema.exactOptional(),
                    channel: ObjsScopesSchema.exactOptional(),
                    group: ObjsScopesSchema.exactOptional(),
                    im: ObjsScopesSchema.exactOptional(),
                    mpim: ObjsScopesSchema.exactOptional(),
                    team: ObjsScopesSchema.exactOptional(),
                    user: ObjsScopesSchema.exactOptional(),
                  }),
                })
                .meta({
                  description: 'Schema for successful response api.permissions.scopes.list method',
                }),
            ),
          },
        },
        description: 'Typical successful paginated response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              z
                .strictObject({
                  callstack: z
                    .string()
                    .meta({ description: 'Note: PHP callstack is only visible in dev/qa' })
                    .exactOptional(),
                  error: z.enum([
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
                    'token_revoked',
                    'no_permission',
                    'org_login_required',
                    'user_is_bot',
                    'invalid_arg_name',
                    'invalid_array_arg',
                    'invalid_charset',
                    'invalid_form_data',
                    'invalid_post_type',
                    'missing_post_type',
                    'team_added_to_org',
                    'invalid_json',
                    'json_not_object',
                    'request_timeout',
                    'upgrade_required',
                    'fatal_error',
                  ]),
                  ok: DefsOkFalseSchema,
                })
                .meta({
                  description: 'Schema for error response from apps.permissions.scopes.list method',
                }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['apps.permissions.scopes', 'apps'],
  }),
  validator('query', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
