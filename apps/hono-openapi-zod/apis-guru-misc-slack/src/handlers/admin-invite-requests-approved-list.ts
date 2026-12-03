import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminInviteRequestsApprovedListHandler = new Hono().get(
  '/admin.inviteRequests.approved.list',
  describeRoute({
    description: 'List all approved workspace invite requests.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.inviteRequests.approved.list',
    },
    operationId: 'admin_inviteRequests_approved_list',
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
    security: [{ slackAuth: ['admin.invites:read'] }],
    tags: ['admin.inviteRequests.approved', 'admin'],
  }),
  validator(
    'query',
    z.object({
      team_id: z.string().exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  validator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
