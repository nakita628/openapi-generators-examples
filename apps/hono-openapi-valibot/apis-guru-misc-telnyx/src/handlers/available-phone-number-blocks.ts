import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        'filter[phone_number][starts_with]': v.pipe(v.string(), v.metadata({ examples: ['201'] })),
        'filter[phone_number][ends_with]': v.pipe(v.string(), v.metadata({ examples: ['8000'] })),
        'filter[phone_number][contains]': v.pipe(v.string(), v.metadata({ examples: ['456'] })),
        'filter[locality]': v.string(),
        'filter[administrative_area]': v.pipe(v.string(), v.metadata({ examples: ['IL'] })),
        'filter[country_code]': v.pipe(v.string(), v.metadata({ examples: ['US'] })),
        'filter[national_destination_code]': v.string(),
        'filter[rate_center]': v.pipe(v.string(), v.metadata({ examples: ['CHICAGO HEIGHTS'] })),
        'filter[number_type]': v.pipe(
          v.literal('toll-free'),
          v.metadata({ examples: ['toll-free'] }),
        ),
        'filter[features]': v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['sms', 'mms', 'voice', 'fax', 'emergency'])),
          ),
          v.metadata({ examples: ['voice,sms'] }),
        ),
        'filter[minimum_block_size]': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [100] }),
        ),
        'filter[limit]': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [100] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
