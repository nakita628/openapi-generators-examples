import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionCreatePlatformApplicationRouter = t.router({
  getActionCreatePlatformApplication: t.procedure
    .input(
      type({
        Name: 'string',
        Platform: 'string',
        Attributes: type({ '[string]': StringSchema }),
        Action: "'CreatePlatformApplication'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreatePlatformApplication: t.procedure
    .input(type({ Action: "'CreatePlatformApplication'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
