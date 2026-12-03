import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProxySchema } from '../components'

const t = initTRPC.create()

export const proxyRouter = t.router({
  getProxy: t.procedure
    .input(
      type({
        'Token?': 'string',
        'Address?': 'string',
        'Port?': 'string',
        'Protocol?': 'string',
        'AccessType?': 'string',
        'ResponseTime?': 'string',
        'IsSsl?': 'string',
        'Uptime?': 'string',
        'Country?': 'string',
        'Continent?': 'string',
        'Timezone?': 'string',
        'LastTested?': 'string',
      }),
    )
    .output(ProxySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
