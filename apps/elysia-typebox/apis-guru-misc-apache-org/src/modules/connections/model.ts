import { t, type UnwrapSchema } from 'elysia'

export const ConnectionsModel = {
  get_connectionsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    order_by: t.Optional(t.String()),
  }),
  get_connectionParams: t.Object({ connection_id: t.String() }),
  delete_connectionParams: t.Object({ connection_id: t.String() }),
  patch_connectionParams: t.Object({ connection_id: t.String() }),
  patch_connectionQuery: t.Object({ update_mask: t.Optional(t.Array(t.String())) }),
} as const

export type ConnectionsModel = {
  [k in keyof typeof ConnectionsModel]: UnwrapSchema<(typeof ConnectionsModel)[k]>
}
