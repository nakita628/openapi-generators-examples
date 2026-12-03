import { t, type UnwrapSchema } from 'elysia'

export const PortsModel = {
  findPortByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findPortByIdQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  assignPortParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  assignPortQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  bondPortParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  bondPortQuery: t.Object({
    bulk_enable: t.Optional(t.Boolean()),
    include: t.Optional(t.Array(t.String())),
  }),
  convertLayer2Params: t.Object({ id: t.String({ format: 'uuid' }) }),
  convertLayer2Query: t.Object({ include: t.Optional(t.Array(t.String())) }),
  convertLayer3Params: t.Object({ id: t.String({ format: 'uuid' }) }),
  convertLayer3Query: t.Object({ include: t.Optional(t.Array(t.String())) }),
  disbondPortParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  disbondPortQuery: t.Object({
    bulk_disable: t.Optional(t.Boolean()),
    include: t.Optional(t.Array(t.String())),
  }),
  assignNativeVlanParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  assignNativeVlanQuery: t.Object({ vnid: t.String(), include: t.Optional(t.Array(t.String())) }),
  deleteNativeVlanParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteNativeVlanQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  unassignPortParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  unassignPortQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  findPortVlanAssignmentsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findPortVlanAssignmentsQuery: t.Object({
    include: t.Optional(t.Array(t.String(), { default: ['port', 'virtual_network'] })),
  }),
  findPortVlanAssignmentByPortIdAndAssignmentIdParams: t.Object({
    id: t.String({ format: 'uuid' }),
    assignment_id: t.String({ format: 'uuid' }),
  }),
  findPortVlanAssignmentByPortIdAndAssignmentIdQuery: t.Object({
    include: t.Optional(t.Array(t.String(), { default: ['port', 'virtual_network'] })),
  }),
  findPortVlanAssignmentBatchesParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  createPortVlanAssignmentBatchParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  createPortVlanAssignmentBatchQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  findPortVlanAssignmentBatchByPortIdAndBatchIdParams: t.Object({
    id: t.String({ format: 'uuid' }),
    batch_id: t.String({ format: 'uuid' }),
  }),
  findPortVlanAssignmentBatchByPortIdAndBatchIdQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
  }),
} as const

export type PortsModel = { [k in keyof typeof PortsModel]: UnwrapSchema<(typeof PortsModel)[k]> }
