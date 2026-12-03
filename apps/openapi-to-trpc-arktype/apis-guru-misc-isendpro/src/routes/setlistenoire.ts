import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LISTENOIREReponseSchema } from '../components'

const t = initTRPC.create()

export const setlistenoireRouter = t.router({
  postSetlistenoire: t.procedure
    .input(type({ keyid: 'string', setlisteNoire: "'1'", num: 'string' }))
    .output(LISTENOIREReponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
