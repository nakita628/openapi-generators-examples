import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminInviteRequestsApproveHandler = new Hono().post(
  '/admin.inviteRequests.approve',
  describeRoute({
    description: 'Approve a workspace invite request.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.inviteRequests.approve',
    },
    operationId: 'admin_inviteRequests_approve',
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
    security: [{ slackAuth: ['admin.invites:write'] }],
    tags: ['admin.inviteRequests', 'admin'],
  }),
  validator('header', z.object({ token: z.string() })),
  validator(
    'form',
    z.object({
      invite_request_id: z.string().meta({ description: 'ID of the request to invite.' }),
      team_id: z
        .string()
        .meta({ description: 'ID for the workspace where the invite request was made.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
