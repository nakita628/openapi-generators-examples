import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WithCompanyIdSchema, SalesOrderRequestBaseSchema } from '../components'

export const salesOrdersHandler = new Hono()
  .get(
    '/sales_orders',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
        start_last_updated_date: z.iso
          .date()
          .meta({ examples: ['2025-01-01'] })
          .exactOptional(),
        end_last_updated_date: z.iso
          .date()
          .meta({ examples: ['2025-05-01'] })
          .exactOptional(),
        start_sales_order_date: z.iso
          .date()
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        end_sales_order_date: z.iso
          .date()
          .meta({ examples: ['2024-12-31'] })
          .exactOptional(),
        'charge_employee_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [1001] }),
            ),
          )
          .exactOptional(),
        'charge_member_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .length(26)
                .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
          )
          .exactOptional(),
        'customer_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [12345] }),
            ),
          )
          .exactOptional(),
        sales_order_no: z
          .string()
          .meta({ examples: ['SO-2024-0001'] })
          .exactOptional(),
        canceled: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sales_orders',
    sValidator(
      'json',
      z.intersection(
        z.intersection(WithCompanyIdSchema, SalesOrderRequestBaseSchema),
        z
          .strictObject({})
          .refine((val) =>
            [
              'sales_order_date',
              'customer_id',
              'billing_creating_method_type',
              'billing_partner_id',
              'collecting_partner_id',
              'collection_method_type',
              'lines',
            ].every((key) => Object.hasOwn(val, key)),
          ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sales_orders/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sales_orders/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    sValidator(
      'json',
      z.intersection(
        z.intersection(WithCompanyIdSchema, SalesOrderRequestBaseSchema),
        z.strictObject({
          delivery_template_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(9223372036854775808n))
            .meta({ description: '納品書テンプレートID', examples: [10001] })
            .exactOptional(),
          invoice_template_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(9223372036854775808n))
            .meta({ description: '請求書テンプレートID', examples: [10002] })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sales_orders/:id/cancellation',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    sValidator('json', WithCompanyIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
