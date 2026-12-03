import { t, type UnwrapSchema } from 'elysia'

export const VirtualNetworksModel = {
  getVirtualNetworkParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getVirtualNetworkQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  deleteVirtualNetworkParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteVirtualNetworkQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
} as const

export type VirtualNetworksModel = {
  [k in keyof typeof VirtualNetworksModel]: UnwrapSchema<(typeof VirtualNetworksModel)[k]>
}
