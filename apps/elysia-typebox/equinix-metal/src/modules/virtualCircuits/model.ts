import { t, type UnwrapSchema } from 'elysia'

export const VirtualCircuitsModel = {
  findVirtualCircuitEventsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findVirtualCircuitEventsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  getVirtualCircuitParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getVirtualCircuitQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  updateVirtualCircuitParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateVirtualCircuitQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  deleteVirtualCircuitParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteVirtualCircuitQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
} as const

export type VirtualCircuitsModel = {
  [k in keyof typeof VirtualCircuitsModel]: UnwrapSchema<(typeof VirtualCircuitsModel)[k]>
}
