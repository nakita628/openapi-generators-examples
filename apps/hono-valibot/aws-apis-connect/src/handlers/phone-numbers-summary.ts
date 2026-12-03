import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PhoneNumberTypeSchema, PhoneNumberCountryCodeSchema } from '../components'

export const phoneNumbersSummaryHandler = new Hono().get(
  '/phone-numbers-summary/:InstanceId',
  sValidator(
    'param',
    v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
  ),
  sValidator(
    'query',
    v.partial(
      v.object({
        phoneNumberTypes: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PhoneNumberTypeSchema),
          v.maxLength(2),
        ),
        phoneNumberCountryCodes: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PhoneNumberCountryCodeSchema),
          v.maxLength(10),
        ),
        nextToken: v.string(),
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        MaxResults: v.string(),
        NextToken: v.string(),
      }),
    ),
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
