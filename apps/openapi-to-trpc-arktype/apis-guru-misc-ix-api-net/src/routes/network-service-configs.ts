import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CancellationPolicySchema,
  CancellationRequestSchema,
  NetworkServiceConfigRequestSchema,
  NetworkServiceConfigSchema,
  NetworkServiceConfigUpdatePartialSchema,
  NetworkServiceConfigUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const networkServiceConfigsRouter = t.router({
  getNetworkServiceConfigs: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'state?': 'string',
        'state__is_not?': 'string',
        'managing_account?': 'string',
        'consuming_account?': 'string',
        'external_ref?': 'string',
        'type?': "'exchange_lan' | 'p2p_vc' | 'p2mp_vc' | 'mp2mp_vc' | 'cloud_vc'",
        'inner_vlan?': 'number.integer',
        'outer_vlan?': 'number.integer',
        'capacity?': 'number.integer',
        'network_service?': 'string',
        'connection?': 'string',
        'product_offering?': 'string',
      }),
    )
    .output(type(NetworkServiceConfigSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworkServiceConfigs: t.procedure
    .input(NetworkServiceConfigRequestSchema)
    .output(NetworkServiceConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkServiceConfigsId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(NetworkServiceConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworkServiceConfigsId: t.procedure
    .input(type({ id: type('string').describe(''), body: NetworkServiceConfigUpdateSchema }))
    .output(NetworkServiceConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworkServiceConfigsId: t.procedure
    .input(type({ id: type('string').describe(''), body: CancellationRequestSchema }))
    .output(NetworkServiceConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworkServiceConfigsId: t.procedure
    .input(type({ id: type('string').describe(''), body: NetworkServiceConfigUpdatePartialSchema }))
    .output(NetworkServiceConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkServiceConfigsIdCancellationPolicy: t.procedure
    .input(type({ id: type('string').describe(''), 'decommission_at?': 'string' }))
    .output(CancellationPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
