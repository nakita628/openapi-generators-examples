import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  NetworkFeatureConfigRequestSchema,
  NetworkFeatureConfigSchema,
  NetworkFeatureConfigUpdatePartialSchema,
  NetworkFeatureConfigUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const networkFeatureConfigsRouter = t.router({
  getNetworkFeatureConfigs: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'state?': 'string',
        'state__is_not?': 'string',
        'managing_account?': 'string',
        'consuming_account?': 'string',
        'external_ref?': 'string',
        'type?': "'route_server'",
        'service_config?': 'string',
        'network_feature?': 'string',
      }),
    )
    .output(type(NetworkFeatureConfigSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworkFeatureConfigs: t.procedure
    .input(NetworkFeatureConfigRequestSchema)
    .output(NetworkFeatureConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkFeatureConfigsId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(NetworkFeatureConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworkFeatureConfigsId: t.procedure
    .input(type({ id: type('string').describe(''), body: NetworkFeatureConfigUpdateSchema }))
    .output(NetworkFeatureConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworkFeatureConfigsId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(NetworkFeatureConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworkFeatureConfigsId: t.procedure
    .input(type({ id: type('string').describe(''), body: NetworkFeatureConfigUpdatePartialSchema }))
    .output(NetworkFeatureConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
