import { t, type UnwrapSchema } from 'elysia'
import {
  AuthenticateUserByNameSchema,
  CreateUserByNameSchema,
  ForgotPasswordDtoSchema,
  ForgotPasswordPinDtoSchema,
  QuickConnectDtoSchema,
  UpdateUserPasswordSchema,
  UserConfigurationSchema,
  UserDtoSchema,
  UserPolicySchema,
} from '../../components/schemas'

export const UsersModel = {
  GetUsersQuery: t.Object({
    isHidden: t.Optional(t.Boolean()),
    isDisabled: t.Optional(t.Boolean()),
  }),
  GetUsersResponse200: t.Array(UserDtoSchema),
  UpdateUserQuery: t.Object({ userId: t.Optional(t.String({ format: 'uuid' })) }),
  UpdateUserBody: UserDtoSchema,
  GetUserByIdParams: t.Object({ userId: t.String({ format: 'uuid' }) }),
  DeleteUserParams: t.Object({ userId: t.String({ format: 'uuid' }) }),
  UpdateUserPolicyParams: t.Object({ userId: t.String({ format: 'uuid' }) }),
  UpdateUserPolicyBody: UserPolicySchema,
  AuthenticateUserByNameBody: AuthenticateUserByNameSchema,
  AuthenticateWithQuickConnectBody: QuickConnectDtoSchema,
  UpdateUserConfigurationQuery: t.Object({ userId: t.Optional(t.String({ format: 'uuid' })) }),
  UpdateUserConfigurationBody: UserConfigurationSchema,
  ForgotPasswordBody: ForgotPasswordDtoSchema,
  ForgotPasswordPinBody: ForgotPasswordPinDtoSchema,
  CreateUserByNameBody: CreateUserByNameSchema,
  UpdateUserPasswordQuery: t.Object({ userId: t.Optional(t.String({ format: 'uuid' })) }),
  UpdateUserPasswordBody: UpdateUserPasswordSchema,
  GetPublicUsersResponse200: t.Array(UserDtoSchema),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
