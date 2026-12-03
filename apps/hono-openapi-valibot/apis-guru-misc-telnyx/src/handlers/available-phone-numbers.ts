import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        'filter[phone_number][starts_with]': v.string(),
        'filter[phone_number][ends_with]': v.string(),
        'filter[phone_number][contains]': v.string(),
        'filter[locality]': v.string(),
        'filter[administrative_area]': v.pipe(v.string(), v.metadata({ examples: ['IL'] })),
        'filter[country_code]': v.pipe(v.string(), v.metadata({ examples: ['US'] })),
        'filter[national_destination_code]': v.string(),
        'filter[rate_center]': v.pipe(v.string(), v.metadata({ examples: ['CHICAGO HEIGHTS'] })),
        'filter[number_type]': v.pipe(
          v.picklist(['toll-free', 'national', 'mobile', 'local']),
          v.metadata({ examples: ['local'] }),
        ),
        'filter[features]': v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['sms', 'mms', 'voice', 'fax', 'emergency'])),
          ),
          v.metadata({ examples: ['voice,sms'] }),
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
        'filter[best_effort]': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
        'filter[quickship]': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
        'filter[reservable]': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
        'filter[exclude_held_numbers]': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
