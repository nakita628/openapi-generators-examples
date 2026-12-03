import { t, type UnwrapSchema } from 'elysia'
import { GroupSchema, GroupMembershipSchema, UserSchema } from '../../components/schemas'

export const GroupsAddUserModel = {
  groupsAddUserBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Identifier for the group' }),
    userId: t.String({
      format: 'uuid',
      description: 'Identifier for the user to add to the group',
    }),
    permission: t.Optional(
      t.UnionEnum(['member', 'admin'], {
        description:
          "The permission level for the user within the group. When omitted for a new membership this defaults to `member`, and an existing membership's permission is left unchanged.",
        default: undefined,
      }),
    ),
  }),
  groupsAddUserResponse200: t.Object({
    data: t.Optional(
      t.Object({
        users: t.Optional(t.Array(UserSchema)),
        groups: t.Optional(t.Array(GroupSchema)),
        groupMemberships: t.Optional(t.Array(GroupMembershipSchema)),
      }),
    ),
  }),
  groupsAddUserResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type GroupsAddUserModel = {
  [k in keyof typeof GroupsAddUserModel]: UnwrapSchema<(typeof GroupsAddUserModel)[k]>
}
