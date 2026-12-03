import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  getUserParams: t.Object({ userId: t.String() }),
  updateUserRoleParams: t.Object({ userId: t.String() }),
  updateUserRoleBody: t.Object({
    role: t.Optional(
      t.UnionEnum(
        ['owner', 'member', 'admin', 'it-admin', 'network-admin', 'billing-admin', 'auditor'],
        {
          example: 'member',
          description:
            'The role of the user. Learn more about [user roles](/docs/reference/user-roles).\nA pending user cannot be made the owner until they are approved.\n',
          default: undefined,
        },
      ),
    ),
  }),
  approveUserParams: t.Object({ userId: t.String() }),
  suspendUserParams: t.Object({ userId: t.String() }),
  restoreUserParams: t.Object({ userId: t.String() }),
  deleteUserParams: t.Object({ userId: t.String() }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
