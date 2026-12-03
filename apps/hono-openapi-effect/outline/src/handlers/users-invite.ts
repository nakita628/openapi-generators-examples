import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(
                    Schema.Struct({
                      sent: Schema.optionalKey(Schema.Array(InviteSchema)),
                      users: Schema.optionalKey(Schema.Array(UserSchema)),
                    }),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        invites: Schema.Array(InviteSchema),
        suppressEmail: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
