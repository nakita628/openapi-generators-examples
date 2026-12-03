import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const convertRouter = t.router({
  getConvert: t.procedure
    .input(type({ url: 'string.url' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConvert: t.procedure.output(type('unknown')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
