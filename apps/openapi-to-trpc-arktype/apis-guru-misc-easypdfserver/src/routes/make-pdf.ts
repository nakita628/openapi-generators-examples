import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const makePdfRouter = t.router({
  postMakePdf: t.procedure
    .input(type({ 'html?': 'string', key: 'string', 'url?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
