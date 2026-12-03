import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const languagesRouter = t.router({
  getLanguagesType: t.procedure.input(type({ type: "'movies' | 'shows'" })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
