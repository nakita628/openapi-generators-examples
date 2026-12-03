import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UALookupResponseSchema } from '../components'

const t = initTRPC.create()

export const uaLookupRouter = t.router({
  getUaLookup: t.procedure
    .input(
      type({
        ua: 'string',
        'ua-version?': 'string',
        'ua-platform?': 'string',
        'ua-platform-version?': 'string',
        'ua-mobile?': 'string',
        'device-model?': 'string',
        'device-brand?': 'string',
      }),
    )
    .output(UALookupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
