import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  get_usersQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    order_by: t.Optional(t.String()),
  }),
  get_userParams: t.Object({ username: t.String() }),
  delete_userParams: t.Object({ username: t.String() }),
  patch_userParams: t.Object({ username: t.String() }),
  patch_userQuery: t.Object({ update_mask: t.Optional(t.Array(t.String())) }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
