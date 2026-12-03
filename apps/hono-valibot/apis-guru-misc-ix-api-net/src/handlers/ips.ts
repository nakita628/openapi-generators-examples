import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
          managing_account: v.string(),
          consuming_account: v.string(),
          external_ref: v.string(),
          network_service: v.string(),
          network_service_config: v.string(),
          network_feature: v.string(),
          network_feature_config: v.string(),
          version: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          fqdn: v.string(),
          prefix_length: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          valid_not_before: v.string(),
          valid_not_after: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ips', sValidator('json', IpAddressRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ips/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ips/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    sValidator('json', IpAddressUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ips/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    sValidator('json', IpAddressUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
