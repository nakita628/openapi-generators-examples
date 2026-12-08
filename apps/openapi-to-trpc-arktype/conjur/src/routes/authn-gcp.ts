import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const authnGcpRouter = t.router({
  postAuthnGcpAccountAuthenticate: t.procedure.input(type({ account: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthnGcpAccountStatus: t.procedure
    .input(type({ account: 'string' }))
    .output(
      type({
        status: type('string').describe(
          "The status of the endpoint, 'error' if there was an error",
        ),
        'error?': type('string').describe('The error message if there was an error'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
