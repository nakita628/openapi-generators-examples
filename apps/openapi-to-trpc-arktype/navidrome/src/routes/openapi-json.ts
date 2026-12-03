import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const openapiJsonRouter = t.router({
  getOpenapiJson: t.procedure.output(type({}).describe('OpenAPI 3.0 document.')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
