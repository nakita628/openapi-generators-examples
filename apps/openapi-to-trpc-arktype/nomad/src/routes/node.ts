import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AllocationListStubSchema,
  DrainSpecSchema,
  NodeDrainUpdateResponseSchema,
  NodeEligibilityUpdateResponseSchema,
  NodePurgeResponseSchema,
  NodeSchema,
} from '../components'

const t = initTRPC.create()

export const nodeRouter = t.router({
  getNodeNodeId: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        nodeId: 'string',
      }),
    )
    .output(NodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeNodeIdAllocations: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        nodeId: 'string',
      }),
    )
    .output(type(AllocationListStubSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodeNodeIdDrain: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        nodeId: 'string',
        'DrainSpec?': DrainSpecSchema,
        'MarkEligible?': 'boolean',
        'Meta?': type({ '[string]': 'string' }),
        'NodeID?': 'string',
      }),
    )
    .output(NodeDrainUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodeNodeIdEligibility: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        nodeId: 'string',
        'Eligibility?': 'string',
        'NodeID?': 'string',
      }),
    )
    .output(NodeEligibilityUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodeNodeIdPurge: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        nodeId: 'string',
      }),
    )
    .output(NodePurgeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
