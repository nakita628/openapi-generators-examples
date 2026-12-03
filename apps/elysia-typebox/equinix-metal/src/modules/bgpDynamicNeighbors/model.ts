import { t, type UnwrapSchema } from 'elysia'

export const BgpDynamicNeighborsModel = {
  getBgpDynamicNeighborsByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getBgpDynamicNeighborsByIdQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  deleteBgpDynamicNeighborByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteBgpDynamicNeighborByIdQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
} as const

export type BgpDynamicNeighborsModel = {
  [k in keyof typeof BgpDynamicNeighborsModel]: UnwrapSchema<(typeof BgpDynamicNeighborsModel)[k]>
}
