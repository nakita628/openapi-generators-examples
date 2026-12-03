import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeletePlatformVersionRouter = t.router({
  getActionDeletePlatformVersion: t.procedure
    .input(
      type({
        'PlatformArn?': 'string',
        Action: "'DeletePlatformVersion'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeletePlatformVersion: t.procedure
    .input(type({ Action: "'DeletePlatformVersion'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
