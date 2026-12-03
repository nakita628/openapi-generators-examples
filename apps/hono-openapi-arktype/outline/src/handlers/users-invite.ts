import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UserSchema,
  InviteSchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const usersInviteHandler = new Hono().post(
  '/users.invite',
  describeRoute({
    tags: ['Users'],
    summary: 'Invite users',
    description:
      'Send email invitations to one or more users to join the workspace. Invitations include a link to create an account and join the workspace.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type({
                  'sent?': type(InviteSchema).array(),
                  'users?': type(UserSchema).array(),
                }),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'usersInvite',
  }),
  validator(
    'json',
    type({
      invites: type(InviteSchema).array(),
      'suppressEmail?': type('boolean').describe(
        'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
