import { t, type UnwrapSchema } from 'elysia'

export const RolesModel = {
  get_rolesQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    order_by: t.Optional(t.String()),
  }),
  get_roleParams: t.Object({ role_name: t.String() }),
  delete_roleParams: t.Object({ role_name: t.String() }),
  patch_roleParams: t.Object({ role_name: t.String() }),
  patch_roleQuery: t.Object({ update_mask: t.Optional(t.Array(t.String())) }),
} as const

export type RolesModel = { [k in keyof typeof RolesModel]: UnwrapSchema<(typeof RolesModel)[k]> }
