import { t, type UnwrapSchema } from 'elysia'

export const InvitesJsonModel = {
  createInviteHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  createInviteBody: t.Object(
    {
      email: t.Optional(
        t.String({
          example: 'not-a-user-yet@example.com',
          description: 'required for email invites only',
        }),
      ),
      skip_email: t.Optional(t.Boolean({ default: false })),
      custom_message: t.Optional(t.String({ description: 'optional, for email invites' })),
      max_redemptions_allowed: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 5,
          description: 'optional, for link invites',
          default: 1,
        }),
      ),
      topic_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      group_ids: t.Optional(
        t.String({
          example: '42,43',
          description:
            'Optional, either this or `group_names`. Comma separated\nlist for multiple ids.',
        }),
      ),
      group_names: t.Optional(
        t.String({
          example: 'foo,bar',
          description:
            'Optional, either this or `group_ids`. Comma separated\nlist for multiple names.',
        }),
      ),
      expires_at: t.Optional(
        t.String({
          description: 'optional, if not supplied, the invite_expiry_days site\nsetting is used',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  createInviteResponse200: t.Object(
    {
      id: t.Integer({ maximum: 9007199254740991, example: 42 }),
      invite_key: t.String(),
      link: t.String({ example: 'http://example.com/invites/9045fd767efe201ca60c6658bcf14158' }),
      description: t.Union([t.String(), t.Null()]),
      email: t.String({ example: 'not-a-user-yet@example.com' }),
      domain: t.Union([t.String(), t.Null()]),
      emailed: t.Boolean({ example: false }),
      can_delete_invite: t.Boolean(),
      custom_message: t.Union([t.String({ example: 'Hello world!' }), t.Null()]),
      created_at: t.String({ example: '2021-01-01T12:00:00.000Z' }),
      updated_at: t.String({ example: '2021-01-01T12:00:00.000Z' }),
      expires_at: t.String({ example: '2021-02-01T12:00:00.000Z' }),
      expired: t.Boolean({ example: false }),
      grants_admin: t.Boolean({ example: false }),
      grants_moderator: t.Boolean({ example: false }),
      topics: t.Array(t.Object({}), { example: [] }),
      groups: t.Array(t.Object({}), { example: [] }),
    },
    { additionalProperties: false },
  ),
} as const

export type InvitesJsonModel = {
  [k in keyof typeof InvitesJsonModel]: UnwrapSchema<(typeof InvitesJsonModel)[k]>
}
