import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  getUsersByUsernameParams: t.Object({ username: t.String() }),
  getUsersByUsernameResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    firstname: t.Optional(t.String()),
    lastname: t.Optional(t.String()),
  }),
  getPhotoParams: t.Object({ username: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
