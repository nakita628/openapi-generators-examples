import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  IpAddressRequestSchema,
  IpAddressUpdateSchema,
  IpAddressUpdatePartialSchema,
} from '../components'

export const ipsHandler = new Hono()
  .get(
    '/ips',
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
        managing_account: z.string().exactOptional(),
        consuming_account: z.string().exactOptional(),
        external_ref: z.string().exactOptional(),
        network_service: z.string().exactOptional(),
        network_service_config: z.string().exactOptional(),
        network_feature: z.string().exactOptional(),
        network_feature_config: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        fqdn: z.string().exactOptional(),
        prefix_length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        valid_not_before: z.string().exactOptional(),
        valid_not_after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ips', sValidator('json', IpAddressRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ips/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ips/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator('json', IpAddressUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ips/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator('json', IpAddressUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
