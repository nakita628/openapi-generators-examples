import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListEndpointsByPlatformApplicationRouter = t.router({
  getActionListEndpointsByPlatformApplication: t.procedure
    .input(
      type({
        PlatformApplicationArn: 'string',
        'NextToken?': 'string',
        Action: "'ListEndpointsByPlatformApplication'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListEndpointsByPlatformApplication: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        Action: "'ListEndpointsByPlatformApplication'",
        Version: "'2010-03-31'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
