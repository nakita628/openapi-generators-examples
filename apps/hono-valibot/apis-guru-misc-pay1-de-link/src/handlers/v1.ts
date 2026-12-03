import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LinkCreateRequestSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/payment-links',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        merchantId: v.pipe(v.string(), v.regex(/[0-9]+/)),
        accountId: v.pipe(v.string(), v.regex(/[0-9]+/)),
        portalId: v.pipe(v.string(), v.regex(/[0-9]+/)),
        mode: v.pipe(v.string(), v.regex(/live|test/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/payment-links', sValidator('json', LinkCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/payment-links/:linkId',
    sValidator(
      'param',
      v.object({ linkId: v.pipe(v.string(), v.regex(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-links/:linkId',
    sValidator(
      'param',
      v.object({ linkId: v.pipe(v.string(), v.regex(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/)) }),
    ),
    sValidator('json', LinkCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
