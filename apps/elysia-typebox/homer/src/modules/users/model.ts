import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  usersListQuery: t.Object({
    'page[limit]': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'page[cursor]': t.Optional(t.String()),
    sort: t.Optional(t.String()),
    search: t.Optional(t.String()),
    'filter[username]': t.Optional(t.String()),
    'filter[email]': t.Optional(t.String()),
    'filter[user_group]': t.Optional(t.String()),
    'filter[enabled]': t.Optional(t.Boolean()),
  }),
  usersGetParams: t.Object({ userId: t.String({ format: 'uuid' }) }),
  usersDeleteParams: t.Object({ userId: t.String({ format: 'uuid' }) }),
  usersUpdateParams: t.Object({ userId: t.String({ format: 'uuid' }) }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
