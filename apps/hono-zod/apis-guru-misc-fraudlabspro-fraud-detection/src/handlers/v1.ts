import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .post(
    '/v1/order/feedback',
    sValidator(
      'query',
      z.object({
        id: z.string(),
        key: z.string(),
        format: z.enum(['json', 'xml']).exactOptional(),
        action: z.enum(['APPROVE', 'REJECT', 'REJECT_BLACKLIST']),
        notes: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/order/screen',
    sValidator(
      'query',
      z.object({
        ip: z.string(),
        key: z.string(),
        format: z.enum(['json', 'xml']).exactOptional(),
        last_name: z.string().exactOptional(),
        first_name: z.string().exactOptional(),
        bill_addr: z.string().exactOptional(),
        bill_city: z.string().exactOptional(),
        bill_state: z.string().exactOptional(),
        bill_country: z.string().exactOptional(),
        bill_zip_code: z.string().exactOptional(),
        ship_addr: z.string().exactOptional(),
        ship_city: z.string().exactOptional(),
        ship_state: z.string().exactOptional(),
        ship_country: z.string().exactOptional(),
        ship_zip_code: z.string().exactOptional(),
        email_domain: z.string().exactOptional(),
        user_phone: z.string().exactOptional(),
        email: z.string().exactOptional(),
        email_hash: z.string().exactOptional(),
        username_hash: z.string().exactOptional(),
        password_hash: z.string().exactOptional(),
        bin_no: z.string().exactOptional(),
        card_hash: z.string().exactOptional(),
        avs_result: z.string().exactOptional(),
        cvv_result: z.string().exactOptional(),
        user_order_id: z.string().exactOptional(),
        user_order_memo: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        currency: z.string().exactOptional(),
        department: z.string().exactOptional(),
        payment_mode: z.string().exactOptional(),
        flp_checksum: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
