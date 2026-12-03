import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminAppsApproveHandler = new Hono().post(
  '/admin.apps.approve',
  describeRoute({
    description: 'Approve an app for installation on a workspace.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.apps.approve',
    },
    operationId: 'admin_apps_approve',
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
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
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
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.apps:write'] }],
    tags: ['admin.apps', 'admin'],
  }),
  validator('header', z.object({ token: z.string() })),
  validator(
    'form',
    z.object({
      app_id: z.string().meta({ description: 'The id of the app to approve.' }).exactOptional(),
      request_id: z
        .string()
        .meta({ description: 'The id of the request to approve.' })
        .exactOptional(),
      team_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
