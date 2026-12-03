import { initTRPC, TRPCError } from '@trpc/server'
import { InputCollectionReplaceSchema, OutputCollectionResultSchema } from '../components'

const t = initTRPC.create()

export const ReplaceValuesInCollectionRouter = t.router({
  postReplaceValuesInCollection: t.procedure
    .input(InputCollectionReplaceSchema)
    .output(OutputCollectionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
