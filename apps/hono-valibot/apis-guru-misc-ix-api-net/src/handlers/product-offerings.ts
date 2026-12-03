import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productOfferingsHandler = new Hono()
  .get(
    '/product-offerings',
    sValidator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
          type: v.picklist(['exchange_lan', 'p2p_vc', 'mp2mp_vc', 'p2mp_vc', 'cloud_vc']),
          name: v.string(),
          handover_metro_area: v.string(),
          handover_metro_area_network: v.string(),
          service_metro_area: v.string(),
          service_metro_area_network: v.string(),
          service_provider: v.string(),
          downgrade_allowed: v.picklist(['true', 'true']),
          upgrade_allowed: v.picklist(['true', 'false']),
          bandwidth: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          physical_port_speed: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          service_provider_region: v.string(),
          service_provider_pop: v.string(),
          delivery_method: v.picklist(['dedicated', 'shared']),
          cloud_key: v.string(),
          fields: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product-offerings/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    (c) => { throw new Error('Not implemented') },
  )
