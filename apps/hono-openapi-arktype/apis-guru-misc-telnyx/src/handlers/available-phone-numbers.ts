import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GenericErrorResponseResponse,
  ListAvailablePhoneNumbersResponseResponse,
} from '../components'

export const availablePhoneNumbersHandler = new Hono().get(
  '/available_phone_numbers',
  describeRoute({
    operationId: 'listAvailablePhoneNumbers',
    responses: {
      '200': ListAvailablePhoneNumbersResponseResponse,
      default: GenericErrorResponseResponse,
    },
    summary: 'List available phone numbers',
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
      'filter[number_type]?': "'toll-free' | 'national' | 'mobile' | 'local'",
      'filter[features]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'sms' | 'mms' | 'voice' | 'fax' | 'emergency'").array(),
      ),
      'filter[limit]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter[best_effort]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter[quickship]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter[reservable]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter[exclude_held_numbers]?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
