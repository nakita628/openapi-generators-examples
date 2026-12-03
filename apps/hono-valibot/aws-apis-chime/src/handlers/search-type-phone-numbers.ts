import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const searchTypePhoneNumbersHandler = new Hono().get(
  '/search#type=phone-numbers',
  sValidator(
    'query',
    v.object({
      'area-code': v.optional(v.string()),
      city: v.optional(v.string()),
      country: v.optional(v.pipe(v.string(), v.regex(/[A-Z]{2}/))),
      state: v.optional(v.string()),
      'toll-free-prefix': v.optional(
        v.pipe(v.string(), v.regex(/^8(00|33|44|55|66|77|88)$/), v.codePoints(3)),
      ),
      'phone-number-type': v.optional(v.picklist(['Local', 'TollFree'])),
      'max-results': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
      ),
      'next-token': v.optional(v.string()),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      type: v.literal('phone-numbers'),
    }),
  ),
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
