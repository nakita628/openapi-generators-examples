import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UserInviteSchema, _404Response, _500Response } from '../components'

export const userInvitesHandler = new Hono()
  .get(
    '/user-invites/:userInviteId',
    describeRoute({
      summary: 'Get a user invite',
      description: 'Retrieve a specific user invite.\n',
      operationId: 'getUserInvite',
      tags: ['UserInvites'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserInviteSchema)) },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userInviteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user-invites/:userInviteId',
    describeRoute({
      summary: 'Delete a user invite',
      description:
        'Deletes a specific user invite.\n\n> ⓘ Only permitted for user-owned keys, because invites require an inviting user.\n',
      operationId: 'deleteUserInvite',
      tags: ['UserInvites'],
      responses: {
        '200': { description: 'Successful operation.' },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userInviteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user-invites/:userInviteId/resend',
    describeRoute({
      summary: 'Resend a user invite',
      description:
        'Resend a user invite by email. You can only use this if the specified invite\nwas originally created with an email specified.\nRefer to [creating user invites for a tailnet](#tag/userinvites/post/tailnet/{tailnet}/user-invites).\n\nNote: Invite resends are rate limited to one per minute.\n\n> ⓘ Only permitted for user-owned keys, because invites require an inviting user.\n',
      operationId: 'resendUserInvite',
      tags: ['UserInvites'],
      responses: {
        '200': { description: 'Successful operation.' },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userInviteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
