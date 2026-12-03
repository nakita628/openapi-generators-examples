import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'filter[phone_number][starts_with]': z.string().exactOptional(),
      'filter[phone_number][ends_with]': z.string().exactOptional(),
      'filter[phone_number][contains]': z.string().exactOptional(),
      'filter[locality]': z.string().exactOptional(),
      'filter[administrative_area]': z
        .string()
        .meta({ examples: ['IL'] })
        .exactOptional(),
      'filter[country_code]': z
        .string()
        .meta({ examples: ['US'] })
        .exactOptional(),
      'filter[national_destination_code]': z.string().exactOptional(),
      'filter[rate_center]': z
        .string()
        .meta({ examples: ['CHICAGO HEIGHTS'] })
        .exactOptional(),
      'filter[number_type]': z
        .enum(['toll-free', 'national', 'mobile', 'local'])
        .meta({ examples: ['local'] })
        .exactOptional(),
      'filter[features]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['sms', 'mms', 'voice', 'fax', 'emergency'])),
        )
        .meta({ examples: ['voice,sms'] })
        .exactOptional(),
      'filter[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      'filter[best_effort]': z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
      'filter[quickship]': z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      'filter[reservable]': z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      'filter[exclude_held_numbers]': z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
