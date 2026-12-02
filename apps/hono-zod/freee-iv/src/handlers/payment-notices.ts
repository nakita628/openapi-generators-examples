import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaymentNoticeRequestSchema } from '../components'

export const paymentNoticesHandler = new Hono()
  .get(
    '/payment_notices',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        payment_notice_number: z.string().min(1).max(255).exactOptional(),
        subject: z.string().min(1).max(255).exactOptional(),
        partner_ids: z.string().max(255).exactOptional(),
        sending_status: z.enum(['sent', 'unsent']).exactOptional(),
        cancel_status: z.enum(['canceled', 'uncanceled']).exactOptional(),
        start_payment_notice_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_payment_notice_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        start_collects_on: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_collects_on: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(2147483647),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/payment_notices', sValidator('json', PaymentNoticeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/payment_notices/templates',
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_notices/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
      }),
    ),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/payment_notices/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
      }),
    ),
    sValidator('json', PaymentNoticeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/payment_notices/:id/cancel',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/payment_notices/:id/uncancel',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
