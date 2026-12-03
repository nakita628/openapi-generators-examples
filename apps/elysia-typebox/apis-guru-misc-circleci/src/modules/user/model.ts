import { t, type UnwrapSchema } from 'elysia'

export const UserModel = {
  postUserHerokuKeyResponse403: t.Object({ message: t.Optional(t.String()) }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
