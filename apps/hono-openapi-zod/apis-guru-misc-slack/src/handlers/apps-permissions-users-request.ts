import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const appsPermissionsUsersRequestHandler = new Hono().get(
  '/apps.permissions.users.request',
  describeRoute({
    description:
      'Enables an app to trigger a permissions modal to grant an app access to a user access scope.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/apps.permissions.users.request',
    },
    operationId: 'apps_permissions_users_request',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              z
                .looseObject({ ok: DefsOkTrueSchema })
                .meta({
                  description:
                    'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                }),
            ),
          },
        },
        description: 'Standard success response when used with a user token',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_trigger_id', ok: false } } },
            schema: resolver(
              z
                .looseObject({ ok: DefsOkFalseSchema })
                .meta({
                  description:
                    'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                }),
            ),
          },
        },
        description: 'Standard failure response when trigger_id is invalid',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['apps.permissions.users', 'apps'],
  }),
  validator(
    'query',
    z.object({ token: z.string(), scopes: z.string(), trigger_id: z.string(), user: z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
