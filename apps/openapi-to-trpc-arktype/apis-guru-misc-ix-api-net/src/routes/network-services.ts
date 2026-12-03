import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CancellationPolicySchema,
  CancellationRequestSchema,
  NetworkServiceChangeRequestSchema,
  NetworkServiceRequestPartialSchema,
  NetworkServiceRequestSchema,
  NetworkServiceSchema,
} from '../components'

const t = initTRPC.create()

export const networkServicesRouter = t.router({
  getNetworkServices: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'state?': 'string',
        'state__is_not?': 'string',
        'managing_account?': 'string',
        'consuming_account?': 'string',
        'external_ref?': 'string',
        'type?': "'exchange_lan' | 'p2p_vc' | 'p2mp_vc' | 'mp2mp_vc' | 'cloud_vc'",
        'pop?': 'string',
        'product_offering?': 'string',
      }),
    )
    .output(type(NetworkServiceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworkServices: t.procedure
    .input(NetworkServiceRequestSchema)
    .output(NetworkServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkServicesId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(NetworkServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworkServicesId: t.procedure
    .input(type({ id: type('string').describe(''), body: NetworkServiceRequestSchema }))
    .output(NetworkServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworkServicesId: t.procedure
    .input(type({ id: type('string').describe(''), body: CancellationRequestSchema }))
    .output(NetworkServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworkServicesId: t.procedure
    .input(type({ id: type('string').describe(''), body: NetworkServiceRequestPartialSchema }))
    .output(NetworkServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkServicesIdCancellationPolicy: t.procedure
    .input(type({ id: type('string').describe(''), 'decommission_at?': 'string' }))
    .output(CancellationPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkServicesIdChangeRequest: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(NetworkServiceChangeRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworkServicesIdChangeRequest: t.procedure
    .input(type({ id: type('string').describe(''), body: NetworkServiceChangeRequestSchema }))
    .output(NetworkServiceChangeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworkServicesIdChangeRequest: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(NetworkServiceChangeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
