import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PatchRequestSchema, ProductRequestPOSTSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/catalogs/products',
    sValidator(
      'query',
      v.object({
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(20),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100000),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        total_required: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/catalogs/products',
    sValidator(
      'header',
      v.object({
        prefer: v.optional(v.string(), 'return=minimal'),
        'paypal-request-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', ProductRequestPOSTSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/catalogs/products/:product_id',
    sValidator('param', v.object({ product_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/catalogs/products/:product_id',
    sValidator('param', v.object({ product_id: v.string() })),
    sValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
