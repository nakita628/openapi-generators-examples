import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { Advanced200ResponseSchema, AdvancedRequestValueSchema } from '../components'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatch: t.procedure
    .input(type({ '[string]': AdvancedRequestValueSchema }))
    .output(Advanced200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
