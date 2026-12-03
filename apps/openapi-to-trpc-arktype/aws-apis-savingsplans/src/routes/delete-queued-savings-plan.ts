import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteQueuedSavingsPlanResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteQueuedSavingsPlanRouter = t.router({
  postDeleteQueuedSavingsPlan: t.procedure
    .input(type({ savingsPlanId: type('string').describe('The ID of the Savings Plan.') }))
    .output(DeleteQueuedSavingsPlanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
