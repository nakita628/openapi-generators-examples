import { t, type UnwrapSchema } from 'elysia'
import { GroupSchema, GroupMembershipSchema, UserSchema } from '../../components/schemas'

export const GroupsUpdateUserModel = {
  groupsUpdateUserBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Identifier for the group' }),
    userId: t.String({
      format: 'uuid',
      description: 'Identifier for the user whose membership should be updated',
    }),
    permission: t.UnionEnum(['member', 'admin'], {
      description: 'The permission the user should have within the group',
      default: undefined,
    }),
  }),
  groupsUpdateUserResponse200: t.Object({
    data: t.Optional(
      t.Object({
        users: t.Optional(t.Array(UserSchema)),
        groups: t.Optional(t.Array(GroupSchema)),
        groupMemberships: t.Optional(t.Array(GroupMembershipSchema)),
      }),
    ),
  }),
  groupsUpdateUserResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type GroupsUpdateUserModel = {
  [k in keyof typeof GroupsUpdateUserModel]: UnwrapSchema<(typeof GroupsUpdateUserModel)[k]>
}
