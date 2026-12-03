import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteDBClusterEndpointRouter = t.router({
  getActionDeleteDBClusterEndpoint: t.procedure
    .input(
      type({
        DBClusterEndpointIdentifier: 'string',
        Action: "'DeleteDBClusterEndpoint'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBClusterEndpoint: t.procedure
    .input(type({ Action: "'DeleteDBClusterEndpoint'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
