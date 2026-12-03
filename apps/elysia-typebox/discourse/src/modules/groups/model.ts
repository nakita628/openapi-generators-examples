import { t, type UnwrapSchema } from 'elysia'

export const GroupsModel = {
  listGroupMembersParams: t.Object({ name: t.String() }),
  listGroupMembersResponse200: t.Object(
    {
      members: t.Array(
        t.Object(
          {
            id: t.Integer({ maximum: 9007199254740991 }),
            username: t.String(),
            name: t.Union([t.String(), t.Null()]),
            avatar_template: t.String(),
            title: t.Union([t.String(), t.Null()]),
            last_posted_at: t.String(),
            last_seen_at: t.String(),
            added_at: t.String(),
            timezone: t.String(),
          },
          { additionalProperties: false },
        ),
      ),
      owners: t.Array(
        t.Object(
          {
            id: t.Integer({ maximum: 9007199254740991 }),
            username: t.String(),
            name: t.Union([t.String(), t.Null()]),
            avatar_template: t.String(),
            title: t.Union([t.String(), t.Null()]),
            last_posted_at: t.String(),
            last_seen_at: t.String(),
            added_at: t.String(),
            timezone: t.String(),
          },
          { additionalProperties: false },
        ),
      ),
      meta: t.Object(
        {
          total: t.Integer({ maximum: 9007199254740991 }),
          limit: t.Integer({ maximum: 9007199254740991 }),
          offset: t.Integer({ maximum: 9007199254740991 }),
        },
        { additionalProperties: false },
      ),
    },
    { additionalProperties: false },
  ),
  addGroupMembersParams: t.Object({ name: t.Integer({ maximum: 9007199254740991 }) }),
  addGroupMembersBody: t.Object(
    {
      usernames: t.Optional(
        t.String({ example: 'username1,username2', description: 'comma separated list' }),
      ),
    },
    { additionalProperties: false },
  ),
  addGroupMembersResponse200: t.Object(
    { success: t.String(), usernames: t.Array(t.Unknown()), emails: t.Array(t.Unknown()) },
    { additionalProperties: false },
  ),
  removeGroupMembersParams: t.Object({ name: t.Integer({ maximum: 9007199254740991 }) }),
  removeGroupMembersBody: t.Object(
    {
      usernames: t.Optional(
        t.String({ example: 'username1,username2', description: 'comma separated list' }),
      ),
    },
    { additionalProperties: false },
  ),
  removeGroupMembersResponse200: t.Object(
    {
      success: t.String(),
      usernames: t.Array(t.Unknown()),
      skipped_usernames: t.Array(t.Unknown()),
    },
    { additionalProperties: false },
  ),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
