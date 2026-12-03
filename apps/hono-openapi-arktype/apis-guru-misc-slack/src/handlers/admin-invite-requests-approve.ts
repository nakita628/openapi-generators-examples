import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    security: [{ slackAuth: ['admin.invites:write'] }],
    tags: ['admin.inviteRequests', 'admin'],
  }),
  validator('header', type({ token: 'string' })),
  validator(
    'form',
    type({
      invite_request_id: type('string').describe('ID of the request to invite.'),
      'team_id?': type('string').describe(
        'ID for the workspace where the invite request was made.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
