import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const trackingRouter = t.router({
  getTrackingSnippet: t.procedure
    .input(type({ domain: 'string' }))
    .output(
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(type({ data: type({ domain: 'string', snippet: 'string' }).describe('A snippet') })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
