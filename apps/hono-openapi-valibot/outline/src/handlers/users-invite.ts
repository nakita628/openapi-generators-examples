import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  data: v.partial(
                    v.object({ sent: v.array(InviteSchema), users: v.array(UserSchema) }),
                  ),
                }),
              ),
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
    v.object({
      invites: v.array(InviteSchema),
      suppressEmail: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
