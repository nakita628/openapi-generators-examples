import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  userGetByIdParams: t.Object({ userId: t.String() }),
  userUpdateParams: t.Object({ userId: t.String() }),
  userDestroyParams: t.Object({ userId: t.String() }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
