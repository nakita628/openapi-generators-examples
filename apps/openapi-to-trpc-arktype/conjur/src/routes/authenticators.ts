import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const authenticatorsRouter = t.router({
  getAuthenticators: t.procedure
    .output(
      type({
        'installed?': type('string[]').describe(
          'The authenticators installed on the Conjur server',
        ),
        'configured?': type('string[]').describe(
          'The authenticators configured on the Conjur server',
        ),
        'enabled?': type('string[]').describe('The authenticators enabled on the Conjur server'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
