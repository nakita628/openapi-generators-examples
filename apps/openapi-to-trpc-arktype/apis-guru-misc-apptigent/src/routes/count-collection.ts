import { initTRPC, TRPCError } from '@trpc/server'
import { InputCollectionCountSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const CountCollectionRouter = t.router({
  postCountCollection: t.procedure
    .input(InputCollectionCountSchema)
    .output(OutputNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
