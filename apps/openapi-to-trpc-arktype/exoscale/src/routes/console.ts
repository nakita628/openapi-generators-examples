import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const consoleRouter = t.router({
  getConsoleId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'url?': 'string', 'host?': 'string', 'path?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
