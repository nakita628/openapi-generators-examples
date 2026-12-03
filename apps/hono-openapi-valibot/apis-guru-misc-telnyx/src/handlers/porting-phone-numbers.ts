import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'page[number]': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      'page[size]': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
          '20',
        ),
        v.metadata({ default: 20 }),
      ),
      'filter[porting_order_id]': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      'filter[phone_number]': v.optional(v.string()),
      'filter[activation_status]': v.optional(ActivationStatusSchema),
      'filter[portability_status]': v.optional(PortabilityStatusSchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
