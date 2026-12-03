import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaymentTokenRequestSchema, SetupTokenRequestSchema } from '../components'

export const v3Handler = new Hono()
  .get(
    '/v3/vault/payment-tokens',
    sValidator(
      'query',
      z.object({
        customer_id: z
          .string()
          .regex(/^[0-9a-zA-Z_-]+$/)
          .min(7)
          .max(36),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5),
          )
          .default(5)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10),
          )
          .default(1)
          .exactOptional(),
        total_required: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/vault/payment-tokens',
    sValidator(
      'header',
      z.object({ 'paypal-request-id': z.string().regex(/^.*$/).min(1).max(10000).exactOptional() }),
    ),
    sValidator('json', PaymentTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/vault/payment-tokens/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[0-9a-zA-Z_-]+$/)
          .min(7)
          .max(36),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/vault/payment-tokens/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[0-9a-zA-Z_-]+$/)
          .min(7)
          .max(36),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/vault/setup-tokens',
    sValidator(
      'header',
      z.object({ 'paypal-request-id': z.string().regex(/^.*$/).min(1).max(10000).exactOptional() }),
    ),
    sValidator('json', SetupTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/vault/setup-tokens/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[0-9a-zA-Z_-]+$/)
          .min(7)
          .max(36),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
