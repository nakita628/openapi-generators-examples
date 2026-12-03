import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const invitesHandler = new Hono().post(
  '/invites/create-multiple.json',
  tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
  tbValidator(
    'json',
    Type.Object({
      email: Type.Optional(
        Type.String({
          description:
            'pass 1 email per invite to be generated. other properties\nwill be shared by each invite.',
          examples: [['not-a-user-yet-1@example.com', 'not-a-user-yet-2@example.com']],
        }),
      ),
      skip_email: Type.Optional(Type.Boolean({ default: false })),
      custom_message: Type.Optional(Type.String({ description: 'optional, for email invites' })),
      max_redemptions_allowed: Type.Optional(
        Type.Integer({ description: 'optional, for link invites', examples: [5], default: 1 }),
      ),
      topic_id: Type.Optional(Type.Integer()),
      group_ids: Type.Optional(
        Type.String({
          description:
            'Optional, either this or `group_names`. Comma separated\nlist for multiple ids.',
          examples: ['42,43'],
        }),
      ),
      group_names: Type.Optional(
        Type.String({
          description:
            'Optional, either this or `group_ids`. Comma separated\nlist for multiple names.',
          examples: ['foo,bar'],
        }),
      ),
      expires_at: Type.Optional(
        Type.String({
          description: 'optional, if not supplied, the invite_expiry_days site\nsetting is used',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
