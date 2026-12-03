import { t, type UnwrapSchema } from 'elysia'

export const InvitesJsonModel = {
  createInviteHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  createInviteBody: t.Object({
    custom_message: t.Optional(t.String({ description: 'optional, for email invites' })),
    email: t.Optional(
      t.String({
        examples: ['not-a-user-yet@example.com'],
        description: 'required for email invites only',
      }),
    ),
    expires_at: t.Optional(
      t.String({
        description: 'optional, if not supplied, the invite_expiry_days site\nsetting is used',
      }),
    ),
    group_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'optional, either this or `group_names`',
      }),
    ),
    group_names: t.Optional(t.String({ description: 'optional, either this or `group_id`' })),
    max_redemptions_allowed: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        examples: [5],
        description: 'optional, for link invites',
        default: 1,
      }),
    ),
    skip_email: t.Optional(t.Boolean({ default: false })),
    topic_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  createInviteResponse200: t.Object({
    created_at: t.Optional(t.String({ examples: ['2021-01-01T12:00:00.000Z'] })),
    custom_message: t.Optional(t.Union([t.String({ examples: ['Hello world!'] }), t.Null()])),
    email: t.Optional(t.String({ examples: ['not-a-user-yet@example.com'] })),
    emailed: t.Optional(t.Boolean({ examples: [false] })),
    expired: t.Optional(t.Boolean({ examples: [false] })),
    expires_at: t.Optional(t.String({ examples: ['2021-02-01T12:00:00.000Z'] })),
    groups: t.Optional(t.Array(t.Unknown(), { examples: [[]] })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, examples: [42] })),
    link: t.Optional(
      t.String({ examples: ['http://example.com/invites/9045fd767efe201ca60c6658bcf14158'] }),
    ),
    topics: t.Optional(t.Array(t.Unknown(), { examples: [[]] })),
    updated_at: t.Optional(t.String({ examples: ['2021-01-01T12:00:00.000Z'] })),
  }),
} as const

export type InvitesJsonModel = {
  [k in keyof typeof InvitesJsonModel]: UnwrapSchema<(typeof InvitesJsonModel)[k]>
}
