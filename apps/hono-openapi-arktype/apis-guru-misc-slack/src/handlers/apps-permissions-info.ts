import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsResourcesSchema,
  ObjsScopesSchema,
} from '../components'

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
              type({
                info: type({
                  app_home: type({
                    'resources?': ObjsResourcesSchema,
                    'scopes?': ObjsScopesSchema,
                  }),
                  channel: type({ 'resources?': ObjsResourcesSchema, 'scopes?': ObjsScopesSchema }),
                  group: type({ 'resources?': ObjsResourcesSchema, 'scopes?': ObjsScopesSchema }),
                  im: type({ 'resources?': ObjsResourcesSchema, 'scopes?': ObjsScopesSchema }),
                  mpim: type({ 'resources?': ObjsResourcesSchema, 'scopes?': ObjsScopesSchema }),
                  team: type({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema }),
                }),
                ok: DefsOkTrueSchema,
                '+': 'reject',
              }).describe('Schema for successful response from apps.permissions.info method'),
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
              }).describe('Schema for error response from apps.permissions.info method'),
            ),
          },
        },
        description: 'Standard failure response when used with an invalid token',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['apps.permissions', 'apps'],
  }),
  validator('query', type({ 'token?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
