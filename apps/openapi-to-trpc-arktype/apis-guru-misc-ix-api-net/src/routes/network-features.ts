import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NetworkFeatureSchema } from '../components'

const t = initTRPC.create()

export const networkFeaturesRouter = t.router({
  getNetworkFeatures: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'type?': "'route_server'",
        'required?': 'string',
        'network_service?': 'string',
        'name?': 'string',
      }),
    )
    .output(type(NetworkFeatureSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkFeaturesId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(NetworkFeatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
