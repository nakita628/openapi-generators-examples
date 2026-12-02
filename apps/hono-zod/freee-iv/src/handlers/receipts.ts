import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ReceiptRequestSchema } from '../components'

export const receiptsHandler = new Hono()
  .get(
    '/receipts',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        receipt_number: z.string().min(1).max(255).exactOptional(),
        subject: z.string().min(1).max(255).exactOptional(),
        partner_ids: z.string().max(255).exactOptional(),
        deal_status: z.enum(['registered', 'unregistered']).exactOptional(),
        sending_status: z.enum(['sent', 'unsent']).exactOptional(),
        payment_status: z.enum(['settled', 'unsettled']).exactOptional(),
        cancel_status: z.enum(['canceled', 'uncanceled']).exactOptional(),
        start_receipt_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_receipt_date: z.iso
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
  .post('/receipts', sValidator('json', ReceiptRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/receipts/templates',
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/receipts/:id',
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
    '/receipts/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
      }),
    ),
    sValidator('json', ReceiptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/receipts/:id/cancel',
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
    '/receipts/:id/uncancel',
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
