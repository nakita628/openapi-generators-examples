import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductOfferingPartialSchema, ProductOfferingSchema } from '../components'

const t = initTRPC.create()

export const productOfferingsRouter = t.router({
  getProductOfferings: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'type?': "'exchange_lan' | 'p2p_vc' | 'mp2mp_vc' | 'p2mp_vc' | 'cloud_vc'",
        'name?': 'string',
        'handover_metro_area?': 'string',
        'handover_metro_area_network?': 'string',
        'service_metro_area?': 'string',
        'service_metro_area_network?': 'string',
        'service_provider?': 'string',
        'downgrade_allowed?': "'true' | 'true'",
        'upgrade_allowed?': "'true' | 'false'",
        'bandwidth?': 'number.integer',
        'physical_port_speed?': 'number.integer',
        'service_provider_region?': 'string',
        'service_provider_pop?': 'string',
        'delivery_method?': "'dedicated' | 'shared'",
        'cloud_key?': 'string',
        'fields?': 'string',
      }),
    )
    .output(type(ProductOfferingPartialSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductOfferingsId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(ProductOfferingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
