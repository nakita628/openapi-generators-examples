import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionCreatePlatformEndpointRouter = t.router({
  getActionCreatePlatformEndpoint: t.procedure
    .input(
      type({
        PlatformApplicationArn: 'string',
        Token: 'string',
        'CustomUserData?': 'string',
        'Attributes?': type({ '[string]': StringSchema }),
        Action: "'CreatePlatformEndpoint'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreatePlatformEndpoint: t.procedure
    .input(type({ Action: "'CreatePlatformEndpoint'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
