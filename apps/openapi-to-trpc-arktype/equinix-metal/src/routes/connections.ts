import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EventListSchema,
  EventSchema,
  InterconnectionModeSchema,
  InterconnectionPortListSchema,
  InterconnectionPortSchema,
  InterconnectionSchema,
  VirtualCircuitCreateInputSchema,
  VirtualCircuitListSchema,
  VirtualCircuitSchema,
} from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnectionsConnectionId: t.procedure
    .input(type({ connection_id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(InterconnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsConnectionId: t.procedure
    .input(
      type({
        connection_id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'contact_email?': 'string',
        'description?': 'string',
        'mode?': InterconnectionModeSchema,
        'name?': 'string',
        'redundancy?': type('string').describe(
          "Updating from 'redundant' to 'primary' will remove a secondary port, while updating from 'primary' to 'redundant' will add one.",
        ),
        'tags?': 'string[]',
      }),
    )
    .output(InterconnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsConnectionId: t.procedure
    .input(type({ connection_id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(InterconnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionIdEvents: t.procedure
    .input(
      type({
        connection_id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(EventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionIdPorts: t.procedure
    .input(type({ connection_id: 'string.uuid' }))
    .output(InterconnectionPortListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionIdVirtualCircuits: t.procedure
    .input(type({ connection_id: 'string.uuid' }))
    .output(VirtualCircuitListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionIdPortsId: t.procedure
    .input(
      type({
        connection_id: 'string.uuid',
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
      }),
    )
    .output(InterconnectionPortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionIdPortsIdEvents: t.procedure
    .input(
      type({
        connection_id: 'string.uuid',
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionIdPortsPortIdVirtualCircuits: t.procedure
    .input(
      type({
        connection_id: 'string.uuid',
        port_id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
      }),
    )
    .output(VirtualCircuitListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsConnectionIdPortsPortIdVirtualCircuits: t.procedure
    .input(
      type({
        connection_id: 'string.uuid',
        port_id: 'string.uuid',
        body: VirtualCircuitCreateInputSchema,
      }),
    )
    .output(VirtualCircuitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
