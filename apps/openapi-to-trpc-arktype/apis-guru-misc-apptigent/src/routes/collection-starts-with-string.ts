import { initTRPC, TRPCError } from '@trpc/server'
import { InputCollectionSearchSchema, OutputCollectionStringSchema } from '../components'

const t = initTRPC.create()

export const CollectionStartsWithStringRouter = t.router({
  postCollectionStartsWithString: t.procedure
    .input(InputCollectionSearchSchema)
    .output(OutputCollectionStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
