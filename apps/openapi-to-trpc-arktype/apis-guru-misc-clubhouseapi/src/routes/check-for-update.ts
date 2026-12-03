import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const checkForUpdateRouter = t.router({
  getCheckForUpdate: t.procedure.input(type({ 'is_testflight?': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
