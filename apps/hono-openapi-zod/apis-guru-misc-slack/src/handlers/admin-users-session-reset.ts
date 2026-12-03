import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminUsersSessionResetHandler = new Hono().post(
  '/admin.users.session.reset',
  describeRoute({
    description: 'Wipes all valid sessions on all devices for a given user',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.users.session.reset',
    },
    operationId: 'admin_users_session_reset',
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
    security: [{ slackAuth: ['admin.users:write'] }],
    tags: ['admin.users.session', 'admin'],
  }),
  validator('header', z.object({ token: z.string() })),
  validator(
    'form',
    z.object({
      mobile_only: z
        .stringbool()
        .meta({ description: 'Only expire mobile sessions (default: false)' })
        .exactOptional(),
      user_id: z.string().meta({ description: 'The ID of the user to wipe sessions for' }),
      web_only: z
        .stringbool()
        .meta({ description: 'Only expire web sessions (default: false)' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
