import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                ok: DefsOkTrueSchema,
                scopes: type({
                  'app_home?': ObjsScopesSchema,
                  'channel?': ObjsScopesSchema,
                  'group?': ObjsScopesSchema,
                  'im?': ObjsScopesSchema,
                  'mpim?': ObjsScopesSchema,
                  'team?': ObjsScopesSchema,
                  'user?': ObjsScopesSchema,
                  '+': 'delete',
                }),
                '+': 'delete',
              }).describe('Schema for successful response api.permissions.scopes.list method'),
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
              type({
                'callstack?': type('string').describe(
                  'Note: PHP callstack is only visible in dev/qa',
                ),
                error: type.enumerated(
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
                ),
                ok: DefsOkFalseSchema,
                '+': 'reject',
              }).describe('Schema for error response from apps.permissions.scopes.list method'),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['apps.permissions.scopes', 'apps'],
  }),
  validator('query', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
