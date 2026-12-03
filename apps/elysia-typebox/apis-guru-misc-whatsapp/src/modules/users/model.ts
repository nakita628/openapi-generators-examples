import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  GetUserParams: t.Object({ UserUsername: t.String() }),
  UpdateUserParams: t.Object({ UserUsername: t.String() }),
  DeleteUserParams: t.Object({ UserUsername: t.String() }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
