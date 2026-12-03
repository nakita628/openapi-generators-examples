import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  getUsersQuery: t.Object({
    query: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getUsersByUserIdParams: t.Object({ userId: t.String() }),
  postUsersByUserIdParams: t.Object({ userId: t.String() }),
  postUsersByUserIdQuery: t.Object({
    type: t.Optional(t.String()),
    email: t.Optional(t.String()),
    username: t.Optional(t.String()),
    name: t.Optional(t.String()),
    customData: t.Optional(t.String()),
  }),
  deleteUsersByUserIdParams: t.Object({ userId: t.String() }),
  patchUsersByUserIdParams: t.Object({ userId: t.String() }),
  patchUsersByUserIdQuery: t.Object({
    type: t.Optional(t.String()),
    email: t.Optional(t.String()),
    username: t.Optional(t.String()),
    name: t.Optional(t.String()),
    customData: t.Optional(t.String()),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
