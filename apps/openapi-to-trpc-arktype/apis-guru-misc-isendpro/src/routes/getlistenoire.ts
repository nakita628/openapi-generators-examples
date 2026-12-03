import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getlistenoireRouter = t.router({
  postGetlistenoire: t.procedure
    .input(type({ keyid: 'string', getListeNoire: "'1'" }))
    .output(type('File'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
