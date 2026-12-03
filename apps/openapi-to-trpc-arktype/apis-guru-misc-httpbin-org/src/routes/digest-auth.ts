import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const digestAuthRouter = t.router({
  getDigestAuthQopUserPasswd: t.procedure
    .input(type({ qop: 'string', user: 'string', passwd: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDigestAuthQopUserPasswdAlgorithm: t.procedure
    .input(type({ qop: 'string', user: 'string', passwd: 'string', algorithm: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDigestAuthQopUserPasswdAlgorithmStaleAfter: t.procedure
    .input(
      type({
        qop: 'string',
        user: 'string',
        passwd: 'string',
        algorithm: 'string',
        stale_after: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
