import { t, type UnwrapSchema } from 'elysia'

export const InvitesModel = {
  createMultipleInvitesHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  createMultipleInvitesBody: t.Object({
    email: t.Optional(
      t.String({
        example: ['not-a-user-yet-1@example.com', 'not-a-user-yet-2@example.com'],
        description:
          'pass 1 email per invite to be generated. other properties\nwill be shared by each invite.',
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
  }),
  createMultipleInvitesResponse200: t.Object({
    num_successfully_created_invitations: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 42 }),
    ),
    num_failed_invitations: t.Optional(t.Integer({ maximum: 9007199254740991, example: 42 })),
    failed_invitations: t.Optional(t.Array(t.Unknown(), { example: [] })),
    successful_invitations: t.Optional(
      t.Array(t.Unknown(), {
        example: [
          {
            id: 42,
            link: 'http://example.com/invites/9045fd767efe201ca60c6658bcf14158',
            email: 'not-a-user-yet-1@example.com',
            emailed: true,
            custom_message: 'Hello world!',
            topics: [],
            groups: [],
            created_at: '2021-01-01T12:00:00.000Z',
            updated_at: '2021-01-01T12:00:00.000Z',
            expires_at: '2021-02-01T12:00:00.000Z',
            expired: false,
          },
          {
            id: 42,
            link: 'http://example.com/invites/c6658bcf141589045fd767efe201ca60',
            email: 'not-a-user-yet-2@example.com',
            emailed: true,
            custom_message: 'Hello world!',
            topics: [],
            groups: [],
            created_at: '2021-01-01T12:00:00.000Z',
            updated_at: '2021-01-01T12:00:00.000Z',
            expires_at: '2021-02-01T12:00:00.000Z',
            expired: false,
          },
        ],
      }),
    ),
  }),
} as const

export type InvitesModel = {
  [k in keyof typeof InvitesModel]: UnwrapSchema<(typeof InvitesModel)[k]>
}
