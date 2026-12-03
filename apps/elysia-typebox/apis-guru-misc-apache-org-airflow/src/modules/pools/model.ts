import { t, type UnwrapSchema } from 'elysia'

export const PoolsModel = {
  get_poolsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    order_by: t.Optional(t.String()),
  }),
  get_poolParams: t.Object({ pool_name: t.String() }),
  delete_poolParams: t.Object({ pool_name: t.String() }),
  patch_poolParams: t.Object({ pool_name: t.String() }),
  patch_poolQuery: t.Object({ update_mask: t.Optional(t.Array(t.String())) }),
} as const

export type PoolsModel = { [k in keyof typeof PoolsModel]: UnwrapSchema<(typeof PoolsModel)[k]> }
