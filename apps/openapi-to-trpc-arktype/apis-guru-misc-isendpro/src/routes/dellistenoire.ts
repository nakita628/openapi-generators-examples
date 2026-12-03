import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LISTENOIREReponseSchema } from '../components'

const t = initTRPC.create()

export const dellistenoireRouter = t.router({
  postDellistenoire: t.procedure
    .input(type({ keyid: 'string', delListeNoire: "'1'", num: 'string' }))
    .output(LISTENOIREReponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
