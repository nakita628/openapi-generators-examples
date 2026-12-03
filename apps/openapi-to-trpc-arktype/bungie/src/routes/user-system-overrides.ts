import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CommonModelsCoreSystemSchema } from '../components'

const t = initTRPC.create()

export const UserSystemOverridesRouter = t.router({
  getUserSystemOverrides: t.procedure
    .output(
      type({
        'Response?': type({ '[string]': CommonModelsCoreSystemSchema }),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
