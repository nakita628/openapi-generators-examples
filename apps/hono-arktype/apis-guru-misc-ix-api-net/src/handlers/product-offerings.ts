import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productOfferingsHandler = new Hono()
  .get(
    '/product-offerings',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'type?': "'exchange_lan' | 'p2p_vc' | 'mp2mp_vc' | 'p2mp_vc' | 'cloud_vc'",
        'name?': 'string',
        'handover_metro_area?': 'string',
        'handover_metro_area_network?': 'string',
        'service_metro_area?': 'string',
        'service_metro_area_network?': 'string',
        'service_provider?': 'string',
        'downgrade_allowed?': "'true' | 'true'",
        'upgrade_allowed?': "'true' | 'false'",
        'bandwidth?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'physical_port_speed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'service_provider_region?': 'string',
        'service_provider_pop?': 'string',
        'delivery_method?': "'dedicated' | 'shared'",
        'cloud_key?': 'string',
        'fields?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product-offerings/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
