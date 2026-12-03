import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { McpRequestSchema } from '../components'

const t = initTRPC.create()

export const mcpRouter = t.router({
  postMcp: t.procedure
    .input(McpRequestSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
