import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MetroAreaNetworkSchema } from '../components'

const t = initTRPC.create()

export const metroAreaNetworksRouter = t.router({
  getMetroAreaNetworks: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'name?': 'string',
        'metro_area?': 'string',
        'service_provider?': 'string',
      }),
    )
    .output(type(MetroAreaNetworkSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetroAreaNetworksId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(MetroAreaNetworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
