import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productOfferingsHandler = new Hono()
  .get(
    '/product-offerings',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        type: z.enum(['exchange_lan', 'p2p_vc', 'mp2mp_vc', 'p2mp_vc', 'cloud_vc']).exactOptional(),
        name: z.string().exactOptional(),
        handover_metro_area: z.string().exactOptional(),
        handover_metro_area_network: z.string().exactOptional(),
        service_metro_area: z.string().exactOptional(),
        service_metro_area_network: z.string().exactOptional(),
        service_provider: z.string().exactOptional(),
        downgrade_allowed: z.enum(['true', 'true']).exactOptional(),
        upgrade_allowed: z.enum(['true', 'false']).exactOptional(),
        bandwidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        physical_port_speed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        service_provider_region: z.string().exactOptional(),
        service_provider_pop: z.string().exactOptional(),
        delivery_method: z.enum(['dedicated', 'shared']).exactOptional(),
        cloud_key: z.string().exactOptional(),
        fields: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product-offerings/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
