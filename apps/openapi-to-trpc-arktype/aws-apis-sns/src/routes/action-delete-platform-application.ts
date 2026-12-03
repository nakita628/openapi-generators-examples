import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeletePlatformApplicationRouter = t.router({
  getActionDeletePlatformApplication: t.procedure
    .input(
      type({
        PlatformApplicationArn: 'string',
        Action: "'DeletePlatformApplication'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeletePlatformApplication: t.procedure
    .input(type({ Action: "'DeletePlatformApplication'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
