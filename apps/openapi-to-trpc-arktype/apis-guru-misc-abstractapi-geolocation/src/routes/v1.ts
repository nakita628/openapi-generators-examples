import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InlineResponse200Schema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1: t.procedure
    .input(type({ api_key: 'string', 'ip_address?': 'string', 'fields?': 'string' }))
    .output(InlineResponse200Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
