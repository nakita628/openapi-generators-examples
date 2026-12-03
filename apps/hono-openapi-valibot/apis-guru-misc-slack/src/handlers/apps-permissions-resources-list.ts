import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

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
              v.pipe(
                v.looseObject({
                  ok: DefsOkTrueSchema,
                  resources: v.array(v.partial(v.object({ id: v.string(), type: v.string() }))),
                  response_metadata: v.optional(v.strictObject({ next_cursor: v.string() })),
                }),
                v.description(
                  'Schema for successful response apps.permissions.resources.list method',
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
              v.pipe(
                v.strictObject({
                  callstack: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Note: PHP callstack is only visible in dev/qa'),
                    ),
                  ),
                  error: v.picklist([
                    'invalid_cursor',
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
                }),
                v.description(
                  'Schema for error response from apps.permissions.resources.list method',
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
    v.object({
      token: v.string(),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
