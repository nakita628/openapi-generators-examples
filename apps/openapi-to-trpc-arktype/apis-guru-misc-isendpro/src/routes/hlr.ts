import { initTRPC, TRPCError } from '@trpc/server'
import { HLRReponseSchema, HLRrequestSchema } from '../components'

const t = initTRPC.create()

export const hlrRouter = t.router({
  postHlr: t.procedure
    .input(HLRrequestSchema)
    .output(HLRReponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
