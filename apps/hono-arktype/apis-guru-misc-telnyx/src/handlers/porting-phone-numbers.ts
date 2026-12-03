import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ActivationStatusSchema, PortabilityStatusSchema } from '../components'

export const portingPhoneNumbersHandler = new Hono().get(
  '/porting_phone_numbers',
  sValidator(
    'query',
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'filter[porting_order_id]?': 'string.uuid',
      'filter[phone_number]?': 'string',
      'filter[activation_status]?': ActivationStatusSchema,
      'filter[portability_status]?': PortabilityStatusSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
