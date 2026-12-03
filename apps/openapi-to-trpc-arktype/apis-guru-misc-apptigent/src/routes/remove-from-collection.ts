import { initTRPC, TRPCError } from '@trpc/server'
import { InputCollectionModifySchema, OutputCollectionResultSchema } from '../components'

const t = initTRPC.create()

export const RemoveFromCollectionRouter = t.router({
  postRemoveFromCollection: t.procedure
    .input(InputCollectionModifySchema)
    .output(OutputCollectionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
