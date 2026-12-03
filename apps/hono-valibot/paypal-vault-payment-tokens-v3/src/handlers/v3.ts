import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PaymentTokenRequestSchema, SetupTokenRequestSchema } from '../components'

export const v3Handler = new Hono()
  .get(
    '/v3/vault/payment-tokens',
    sValidator(
      'query',
      v.object({
        customer_id: v.pipe(
          v.string(),
          v.regex(/^[0-9a-zA-Z_-]+$/),
          v.minCodePoints(7),
          v.maxCodePoints(36),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 5 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(5),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10),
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
    '/v3/vault/payment-tokens',
    sValidator(
      'header',
      v.partial(
        v.object({
          'paypal-request-id': v.pipe(
            v.string(),
            v.regex(/^.*$/),
            v.minCodePoints(1),
            v.maxCodePoints(10000),
          ),
        }),
      ),
    ),
    sValidator('json', PaymentTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/vault/payment-tokens/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[0-9a-zA-Z_-]+$/),
          v.minCodePoints(7),
          v.maxCodePoints(36),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/vault/payment-tokens/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[0-9a-zA-Z_-]+$/),
          v.minCodePoints(7),
          v.maxCodePoints(36),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/vault/setup-tokens',
    sValidator(
      'header',
      v.partial(
        v.object({
          'paypal-request-id': v.pipe(
            v.string(),
            v.regex(/^.*$/),
            v.minCodePoints(1),
            v.maxCodePoints(10000),
          ),
        }),
      ),
    ),
    sValidator('json', SetupTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/vault/setup-tokens/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[0-9a-zA-Z_-]+$/),
          v.minCodePoints(7),
          v.maxCodePoints(36),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
