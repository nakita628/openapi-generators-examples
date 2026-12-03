import { t, type UnwrapSchema } from 'elysia'

export const ConnectionsModel = {
  getInterconnectionParams: t.Object({ connection_id: t.String({ format: 'uuid' }) }),
  getInterconnectionQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  updateInterconnectionParams: t.Object({ connection_id: t.String({ format: 'uuid' }) }),
  updateInterconnectionQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  deleteInterconnectionParams: t.Object({ connection_id: t.String({ format: 'uuid' }) }),
  deleteInterconnectionQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  findInterconnectionEventsParams: t.Object({ connection_id: t.String({ format: 'uuid' }) }),
  findInterconnectionEventsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  listInterconnectionPortsParams: t.Object({ connection_id: t.String({ format: 'uuid' }) }),
  listInterconnectionVirtualCircuitsParams: t.Object({
    connection_id: t.String({ format: 'uuid' }),
  }),
  getInterconnectionPortParams: t.Object({
    connection_id: t.String({ format: 'uuid' }),
    port_id: t.String({ format: 'uuid' }),
  }),
  getInterconnectionPortQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  findInterconnectionPortEventsParams: t.Object({
    connection_id: t.String({ format: 'uuid' }),
    port_id: t.String({ format: 'uuid' }),
  }),
  findInterconnectionPortEventsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  listInterconnectionPortVirtualCircuitsParams: t.Object({
    connection_id: t.String({ format: 'uuid' }),
    port_id: t.String({ format: 'uuid' }),
  }),
  listInterconnectionPortVirtualCircuitsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  createInterconnectionPortVirtualCircuitParams: t.Object({
    connection_id: t.String({ format: 'uuid' }),
    port_id: t.String({ format: 'uuid' }),
  }),
} as const

export type ConnectionsModel = {
  [k in keyof typeof ConnectionsModel]: UnwrapSchema<(typeof ConnectionsModel)[k]>
}
