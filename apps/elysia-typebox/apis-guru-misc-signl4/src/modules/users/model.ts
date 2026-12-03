import { t, type UnwrapSchema } from 'elysia'
import { UserInfoSchema } from '../../components/schemas'

export const UsersModel = {
  getUsersResponse200: t.Array(UserInfoSchema),
  getUsersByUserIdParams: t.Object({ userId: t.String() }),
  putUsersByUserIdChangePasswordParams: t.Object({ userId: t.String() }),
  postUsersByUserIdCheckPermissionsParams: t.Object({ userId: t.String() }),
  postUsersByUserIdCheckPermissionsQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getUsersByUserIdDutyStatusParams: t.Object({ userId: t.String() }),
  getUsersByUserIdImageParams: t.Object({ userId: t.String() }),
  getUsersByUserIdImageQuery: t.Object({
    height: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    width: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postUsersByUserIdImageParams: t.Object({ userId: t.String() }),
  putUsersByUserIdProfileParams: t.Object({ userId: t.String() }),
  postUsersByUserIdPunchInParams: t.Object({ userId: t.String() }),
  postUsersByUserIdPunchInAsManagerParams: t.Object({ userId: t.String() }),
  postUsersByUserIdPunchOutParams: t.Object({ userId: t.String() }),
  getUsersByUserIdSetupProgressParams: t.Object({ userId: t.String() }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
