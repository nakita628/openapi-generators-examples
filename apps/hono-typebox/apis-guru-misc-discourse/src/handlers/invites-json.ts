import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const invitesJsonHandler = new Hono().post(
  '/invites.json',
  tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
  tbValidator(
    'json',
    Type.Object({
      custom_message: Type.Optional(Type.String({ description: 'optional, for email invites' })),
      email: Type.Optional(
        Type.String({
          description: 'required for email invites only',
          examples: ['not-a-user-yet@example.com'],
        }),
      ),
      expires_at: Type.Optional(
        Type.String({
          description: 'optional, if not supplied, the invite_expiry_days site\nsetting is used',
        }),
      ),
      group_id: Type.Optional(
        Type.Integer({ description: 'optional, either this or `group_names`' }),
      ),
      group_names: Type.Optional(
        Type.String({ description: 'optional, either this or `group_id`' }),
      ),
      max_redemptions_allowed: Type.Optional(
        Type.Integer({ description: 'optional, for link invites', examples: [5], default: 1 }),
      ),
      skip_email: Type.Optional(Type.Boolean({ default: false })),
      topic_id: Type.Optional(Type.Integer()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
