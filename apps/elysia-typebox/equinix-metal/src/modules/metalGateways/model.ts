import { t, type UnwrapSchema } from 'elysia'

export const MetalGatewaysModel = {
  findMetalGatewayByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findMetalGatewayByIdQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  deleteMetalGatewayParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteMetalGatewayQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  getBgpDynamicNeighborsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getBgpDynamicNeighborsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  createBgpDynamicNeighborParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  createBgpDynamicNeighborQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  getMetalGatewayElasticIpsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getMetalGatewayElasticIpsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  createMetalGatewayElasticIpParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  createMetalGatewayElasticIpQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
} as const

export type MetalGatewaysModel = {
  [k in keyof typeof MetalGatewaysModel]: UnwrapSchema<(typeof MetalGatewaysModel)[k]>
}
