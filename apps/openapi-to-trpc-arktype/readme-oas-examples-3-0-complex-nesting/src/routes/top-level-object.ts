import { initTRPC, TRPCError } from '@trpc/server'
import { ObjectOfEverythingSchema } from '../components'

const t = initTRPC.create()

export const topLevelObjectRouter = t.router({
  postTopLevelObjectOfEverything: t.procedure
    .input(ObjectOfEverythingSchema)
    .output(ObjectOfEverythingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
