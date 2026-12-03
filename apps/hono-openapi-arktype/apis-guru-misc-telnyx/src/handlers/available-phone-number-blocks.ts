import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GenericErrorResponseResponse,
  ListAvailablePhoneNumbersBlockResponseResponse,
} from '../components'

export const availablePhoneNumberBlocksHandler = new Hono().get(
  '/available_phone_number_blocks',
  describeRoute({
    operationId: 'listAvailablePhoneNumberBlocks',
    responses: {
      '200': ListAvailablePhoneNumbersBlockResponseResponse,
      default: GenericErrorResponseResponse,
    },
    summary: 'List available phone number blocks',
    tags: ['Number Search'],
  }),
  validator(
    'query',
    type({
      'filter[phone_number][starts_with]?': 'string',
      'filter[phone_number][ends_with]?': 'string',
      'filter[phone_number][contains]?': 'string',
      'filter[locality]?': 'string',
      'filter[administrative_area]?': 'string',
      'filter[country_code]?': 'string',
      'filter[national_destination_code]?': 'string',
      'filter[rate_center]?': 'string',
      'filter[number_type]?': "'toll-free'",
      'filter[features]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'sms' | 'mms' | 'voice' | 'fax' | 'emergency'").array(),
      ),
      'filter[minimum_block_size]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter[limit]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
