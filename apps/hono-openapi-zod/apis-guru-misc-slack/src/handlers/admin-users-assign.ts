import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminUsersAssignHandler = new Hono().post(
  '/admin.users.assign',
  describeRoute({
    description: 'Add an Enterprise user to a workspace.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.users.assign',
    },
    operationId: 'admin_users_assign',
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
    tags: ['admin.users', 'admin'],
  }),
  validator('header', z.object({ token: z.string() })),
  validator(
    'form',
    z.object({
      channel_ids: z
        .string()
        .meta({
          description: 'Comma separated values of channel IDs to add user in the new workspace.',
        })
        .exactOptional(),
      is_restricted: z
        .stringbool()
        .meta({ description: 'True if user should be added to the workspace as a guest.' })
        .exactOptional(),
      is_ultra_restricted: z
        .stringbool()
        .meta({
          description: 'True if user should be added to the workspace as a single-channel guest.',
        })
        .exactOptional(),
      team_id: z.string().meta({ description: 'The ID (`T1234`) of the workspace.' }),
      user_id: z.string().meta({ description: 'The ID of the user to add to the workspace.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
