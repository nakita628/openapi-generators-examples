import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ChangeRequestSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiChangeRequests: t.procedure
    .output(
      type({
        action: type("'listChangeRequests'").describe('The id of the action'),
        data: type({ rules: type(ChangeRequestSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
