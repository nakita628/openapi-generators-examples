import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteVerifiedAccessEndpointRouter = t.router({
  getActionDeleteVerifiedAccessEndpoint: t.procedure
    .input(
      type({
        VerifiedAccessEndpointId: 'string',
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteVerifiedAccessEndpoint'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVerifiedAccessEndpoint: t.procedure
    .input(type({ Action: "'DeleteVerifiedAccessEndpoint'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
