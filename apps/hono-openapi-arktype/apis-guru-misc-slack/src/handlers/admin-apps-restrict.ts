import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminAppsRestrictHandler = new Hono().post(
  '/admin.apps.restrict',
  describeRoute({
    description: 'Restrict an app for installation on a workspace.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.apps.restrict',
    },
    operationId: 'admin_apps_restrict',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
                'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              type({ ok: DefsOkFalseSchema, '+': 'delete' }).describe(
                'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.apps:write'] }],
    tags: ['admin.apps', 'admin'],
  }),
  validator('header', type({ token: 'string' })),
  validator(
    'form',
    type({
      'app_id?': type('string').describe('The id of the app to restrict.'),
      'request_id?': type('string').describe('The id of the request to restrict.'),
      'team_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
