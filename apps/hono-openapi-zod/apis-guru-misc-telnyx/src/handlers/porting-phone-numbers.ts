import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'filter[porting_order_id]': z.uuid().exactOptional(),
      'filter[phone_number]': z.string().exactOptional(),
      'filter[activation_status]': ActivationStatusSchema.exactOptional(),
      'filter[portability_status]': PortabilityStatusSchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
