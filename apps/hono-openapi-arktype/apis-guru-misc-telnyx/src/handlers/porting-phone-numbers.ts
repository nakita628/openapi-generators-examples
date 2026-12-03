import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ActivationStatusSchema,
  PortabilityStatusSchema,
  ListPhoneNumbersResponse,
} from '../components'

export const portingPhoneNumbersHandler = new Hono().get(
  '/porting_phone_numbers',
  describeRoute({
    description: 'Returns a list of your porting phone numbers.',
    responses: {
      '200': ListPhoneNumbersResponse,
      '401': { description: 'Unauthorized' },
      '422': { description: 'Unprocessable entity. Check message field in response for details.' },
    },
    summary: 'List all porting phone numbers',
    tags: ['Porting Order'],
  }),
  validator(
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
