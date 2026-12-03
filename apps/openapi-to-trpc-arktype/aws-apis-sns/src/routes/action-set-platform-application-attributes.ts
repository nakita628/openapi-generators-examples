import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionSetPlatformApplicationAttributesRouter = t.router({
  getActionSetPlatformApplicationAttributes: t.procedure
    .input(
      type({
        PlatformApplicationArn: 'string',
        Attributes: type({ '[string]': StringSchema }),
        Action: "'SetPlatformApplicationAttributes'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetPlatformApplicationAttributes: t.procedure
    .input(type({ Action: "'SetPlatformApplicationAttributes'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
