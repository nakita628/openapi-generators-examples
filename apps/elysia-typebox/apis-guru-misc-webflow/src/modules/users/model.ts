import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  getUsersQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
  }),
  postUsersHeaders: t.Object({ 'content-type': t.String() }),
  getUsersByUserIdParams: t.Object({ userId: t.String() }),
  deleteUsersByUserIdParams: t.Object({ userId: t.String() }),
  optionsUsersByUserIdParams: t.Object({ userId: t.String() }),
  patchUsersByUserIdParams: t.Object({ userId: t.String() }),
  patchUsersByUserIdHeaders: t.Object({ 'content-type': t.String() }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
