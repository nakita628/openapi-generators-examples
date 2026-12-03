import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono()
  .post(
    '/v1/order/feedback',
    sValidator(
      'query',
      type({
        id: 'string',
        key: 'string',
        'format?': "'json' | 'xml'",
        action: "'APPROVE' | 'REJECT' | 'REJECT_BLACKLIST'",
        'notes?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/order/screen',
    sValidator(
      'query',
      type({
        ip: 'string',
        key: 'string',
        'format?': "'json' | 'xml'",
        'last_name?': 'string',
        'first_name?': 'string',
        'bill_addr?': 'string',
        'bill_city?': 'string',
        'bill_state?': 'string',
        'bill_country?': 'string',
        'bill_zip_code?': 'string',
        'ship_addr?': 'string',
        'ship_city?': 'string',
        'ship_state?': 'string',
        'ship_country?': 'string',
        'ship_zip_code?': 'string',
        'email_domain?': 'string',
        'user_phone?': 'string',
        'email?': 'string',
        'email_hash?': 'string',
        'username_hash?': 'string',
        'password_hash?': 'string',
        'bin_no?': 'string',
        'card_hash?': 'string',
        'avs_result?': 'string',
        'cvv_result?': 'string',
        'user_order_id?': 'string',
        'user_order_memo?': 'string',
        'amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency?': 'string',
        'department?': 'string',
        'payment_mode?': 'string',
        'flp_checksum?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
