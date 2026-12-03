import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const outlineSchemaRouter = t.router({
  getOutlineSchemaSchemaVersionStoryOutlineJson: t.procedure
    .input(type({ schema_version: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
