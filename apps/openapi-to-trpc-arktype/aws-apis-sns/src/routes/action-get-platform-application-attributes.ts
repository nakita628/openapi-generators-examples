import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetPlatformApplicationAttributesRouter = t.router({
  getActionGetPlatformApplicationAttributes: t.procedure
    .input(
      type({
        PlatformApplicationArn: 'string',
        Action: "'GetPlatformApplicationAttributes'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetPlatformApplicationAttributes: t.procedure
    .input(type({ Action: "'GetPlatformApplicationAttributes'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
