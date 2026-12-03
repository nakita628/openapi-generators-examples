import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AllocStopResponseSchema, AllocationSchema, ServiceRegistrationSchema } from '../components'

const t = initTRPC.create()

export const allocationRouter = t.router({
  getAllocationAllocID: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        allocID: 'string',
      }),
    )
    .output(AllocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAllocationAllocIDServices: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        allocID: 'string',
      }),
    )
    .output(type(ServiceRegistrationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAllocationAllocIDStop: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        allocID: 'string',
        'no_shutdown_delay?': 'boolean',
      }),
    )
    .output(AllocStopResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
