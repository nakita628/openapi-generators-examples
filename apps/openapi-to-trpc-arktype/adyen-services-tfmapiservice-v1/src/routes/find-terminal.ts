import { initTRPC, TRPCError } from '@trpc/server'
import { FindTerminalRequestSchema, FindTerminalResponseSchema } from '../components'

const t = initTRPC.create()

export const findTerminalRouter = t.router({
  postFindTerminal: t.procedure
    .input(FindTerminalRequestSchema)
    .output(FindTerminalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
