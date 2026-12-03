import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BatchSchema } from '../components'

const t = initTRPC.create()

export const batchesRouter = t.router({
  getBatchesId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]' }))
    .output(BatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBatchesId: t.procedure
    .input(type({ id: 'string.uuid', 'remove_associated_instances?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
