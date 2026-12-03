import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { WithCompanyIdSchema, PurchaseOrderRequestBaseSchema } from '../components'

export const purchaseOrdersHandler = new Hono()
  .get(
    '/purchase_orders',
    sValidator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'start_registered_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_registered_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'start_last_updated_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_last_updated_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'start_purchase_order_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_purchase_order_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'charge_employee_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
              .narrow(
                (data, ctx) =>
                  data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
              ),
          ).array(),
        ),
        'charge_member_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
            ),
          ).array(),
        ),
        'supplier_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
              .narrow(
                (data, ctx) =>
                  data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
              ),
          ).array(),
        ),
        'business_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
            ),
          ).array(),
        ),
        'purchase_order_no?': 'string',
        'payment_status?': "'none' | 'not_settled' | 'partially_settled' | 'settled'",
        'issued?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'procurement_status?': "'not_sold' | 'partially_sold' | 'sold'",
        'canceled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/purchase_orders',
    sValidator(
      'json',
      type(
        type(WithCompanyIdSchema).and(
          type({
            purchase_order_date: 'unknown',
            supplier_id: 'unknown',
            payment_method_type: 'unknown',
            payment_partner_id: 'unknown',
            lines: 'unknown',
            '+': 'reject',
          }),
        ),
      ).and(PurchaseOrderRequestBaseSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/purchase_orders/:id',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/purchase_orders/:id',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      }),
    ),
    sValidator(
      'json',
      type(
        type(WithCompanyIdSchema).and(
          type({
            'branch_no?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
            ).describe('枝番'),
            '+': 'reject',
          }),
        ),
      ).and(PurchaseOrderRequestBaseSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/purchase_orders/:id/cancellation',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      }),
    ),
    sValidator('json', WithCompanyIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
