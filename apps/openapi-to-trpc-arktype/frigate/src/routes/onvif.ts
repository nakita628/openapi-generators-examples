import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const onvifRouter = t.router({
  getOnvifProbe: t.procedure
    .input(
      type({
        'host?': 'string',
        'port?': 'number.integer',
        'username?': 'string',
        'password?': 'string',
        'test?': 'boolean',
        'auth_type?': 'string',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
