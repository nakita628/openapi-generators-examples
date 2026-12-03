import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribePlatformVersionRouter = t.router({
  getActionDescribePlatformVersion: t.procedure
    .input(
      type({
        'PlatformArn?': 'string',
        Action: "'DescribePlatformVersion'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePlatformVersion: t.procedure
    .input(type({ Action: "'DescribePlatformVersion'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
