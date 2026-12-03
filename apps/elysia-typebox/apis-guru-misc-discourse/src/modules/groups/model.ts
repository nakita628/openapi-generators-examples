import { t, type UnwrapSchema } from 'elysia'

export const GroupsModel = {
  listGroupMembersParams: t.Object({ id: t.String() }),
  listGroupMembersResponse200: t.Object(
    {
      members: t.Array(
        t.Object(
          {
            added_at: t.String(),
            avatar_template: t.String(),
            id: t.Integer({ maximum: 9007199254740991 }),
            last_posted_at: t.String(),
            last_seen_at: t.String(),
            name: t.Union([t.String(), t.Null()]),
            timezone: t.String(),
            title: t.Union([t.String(), t.Null()]),
            username: t.String(),
          },
          { additionalProperties: false },
        ),
      ),
      meta: t.Object(
        {
          limit: t.Integer({ maximum: 9007199254740991 }),
          offset: t.Integer({ maximum: 9007199254740991 }),
          total: t.Integer({ maximum: 9007199254740991 }),
        },
        { additionalProperties: false },
      ),
      owners: t.Array(
        t.Object(
          {
            added_at: t.String(),
            avatar_template: t.String(),
            id: t.Integer({ maximum: 9007199254740991 }),
            last_posted_at: t.String(),
            last_seen_at: t.String(),
            name: t.Union([t.String(), t.Null()]),
            timezone: t.String(),
            title: t.Union([t.String(), t.Null()]),
            username: t.String(),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  addGroupMembersParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  addGroupMembersBody: t.Object(
    {
      usernames: t.Optional(
        t.String({ examples: ['username1,username2'], description: 'comma separated list' }),
      ),
    },
    { additionalProperties: false },
  ),
  addGroupMembersResponse200: t.Object(
    { emails: t.Array(t.Unknown()), success: t.String(), usernames: t.Array(t.Unknown()) },
    { additionalProperties: false },
  ),
  removeGroupMembersParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  removeGroupMembersBody: t.Object(
    {
      usernames: t.Optional(
        t.String({ examples: ['username1,username2'], description: 'comma separated list' }),
      ),
    },
    { additionalProperties: false },
  ),
  removeGroupMembersResponse200: t.Object(
    {
      skipped_usernames: t.Array(t.Unknown()),
      success: t.String(),
      usernames: t.Array(t.Unknown()),
    },
    { additionalProperties: false },
  ),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
