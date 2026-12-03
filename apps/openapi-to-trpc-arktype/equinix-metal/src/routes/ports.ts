import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PortConvertLayer3InputRequestIpsInnerSchema,
  PortSchema,
  PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema,
  PortVlanAssignmentBatchListSchema,
  PortVlanAssignmentBatchSchema,
  PortVlanAssignmentListSchema,
  PortVlanAssignmentSchema,
} from '../components'

const t = initTRPC.create()

export const portsRouter = t.router({
  getPortsId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]' }))
    .output(PortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdAssign: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'vnid?': type('string').describe(
          'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
        ),
      }),
    )
    .output(PortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdBond: t.procedure
    .input(type({ id: 'string.uuid', 'bulk_enable?': 'boolean', 'include?': 'string[]' }))
    .output(PortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdConvertLayer2: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'vnid?': type('string').describe(
          'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
        ),
      }),
    )
    .output(PortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdConvertLayer3: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'request_ips?': type(PortConvertLayer3InputRequestIpsInnerSchema).array(),
      }),
    )
    .output(PortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdDisbond: t.procedure
    .input(type({ id: 'string.uuid', 'bulk_disable?': 'boolean', 'include?': 'string[]' }))
    .output(PortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdNativeVlan: t.procedure
    .input(type({ id: 'string.uuid', vnid: 'string', 'include?': 'string[]' }))
    .output(PortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePortsIdNativeVlan: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]' }))
    .output(PortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdUnassign: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'vnid?': type('string').describe(
          'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
        ),
      }),
    )
    .output(PortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortsIdVlanAssignments: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]' }))
    .output(PortVlanAssignmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortsIdVlanAssignmentsAssignmentId: t.procedure
    .input(type({ id: 'string.uuid', assignment_id: 'string.uuid', 'include?': 'string[]' }))
    .output(PortVlanAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortsIdVlanAssignmentsBatches: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(PortVlanAssignmentBatchListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortsIdVlanAssignmentsBatches: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'vlan_assignments?': type(
          PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema,
        ).array(),
      }),
    )
    .output(PortVlanAssignmentBatchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortsIdVlanAssignmentsBatchesBatchId: t.procedure
    .input(type({ id: 'string.uuid', batch_id: 'string.uuid', 'include?': 'string[]' }))
    .output(PortVlanAssignmentBatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
