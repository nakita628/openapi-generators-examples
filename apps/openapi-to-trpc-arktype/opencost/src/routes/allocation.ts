import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AllocationResponseSchema } from '../components'

const t = initTRPC.create()

export const allocationRouter = t.router({
  getAllocation: t.procedure
    .input(
      type({
        window: 'string',
        'aggregate?': 'string',
        'step?': 'string',
        'accumulate?': 'boolean',
      }),
    )
    .output(AllocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
