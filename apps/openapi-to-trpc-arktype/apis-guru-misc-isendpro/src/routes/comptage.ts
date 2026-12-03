import { initTRPC, TRPCError } from '@trpc/server'
import { ComptageReponseSchema, ComptageRequestSchema } from '../components'

const t = initTRPC.create()

export const comptageRouter = t.router({
  postComptage: t.procedure
    .input(ComptageRequestSchema)
    .output(ComptageReponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
