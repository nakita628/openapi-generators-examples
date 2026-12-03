import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CaseTypeSchema,
  IdTypeSchema,
  LoremTypeSchema,
  NameTypeSchema,
  NumberValidationSchema,
  TextActionTypeSchema,
  TextDtoSchema,
  TextTypeSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/Card',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get Card',
      tags: ['Card'],
    }),
    validator('query', v.partial(v.object({ type: v.string() }))),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Card/Types',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available card types',
      tags: ['Card'],
    }),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/Countries',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available countries',
      tags: ['Finance'],
    }),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/CryptoAddress',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get crypto address',
      tags: ['Finance'],
    }),
    validator(
      'query',
      v.partial(v.object({ cryptoType: v.pipe(v.string(), v.maxCodePoints(100)) })),
    ),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/CryptoAddress/Types',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available crypto types',
      tags: ['Finance'],
    }),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/Iban/:countryCode',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get IBAN by countryCode',
      tags: ['Finance'],
    }),
    validator('param', v.object({ countryCode: v.pipe(v.string(), v.maxCodePoints(2)) })),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Finance/Vat/Validator',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Finance'] }),
    validator('query', v.object({ country: v.string(), vat: v.string() })),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Misc/Cultures',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Misc'] }),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Misc/Random-Address',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Misc'] }),
    validator(
      'query',
      v.object({
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        culture: v.optional(v.pipe(v.string(), v.maxCodePoints(100)), 'en'),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Name',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get name',
      tags: ['Name'],
    }),
    validator(
      'query',
      v.object({
        nameType: NameTypeSchema,
        quantity: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 5000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(5000),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Name/BrandName',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Generate brand name suggestions',
      tags: ['Name'],
    }),
    validator('query', v.object({ startingWords: v.pipe(v.string(), v.maxCodePoints(100)) })),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Name/BusinessName',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get business names for a specific culture',
      tags: ['Name'],
    }),
    validator(
      'query',
      v.object({
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        cultureCode: v.optional(v.string(), 'en_US'),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Name/Cultures',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available cultures',
      tags: ['Name'],
    }),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Name/Suggestions',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get business name suggestions',
      tags: ['Name'],
    }),
    validator('query', v.object({ startingWords: v.pipe(v.string(), v.maxCodePoints(100)) })),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Phone/Countries',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available countries',
      tags: ['Phone'],
    }),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Phone/Generate',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get bulk telephone numbers for a country',
      tags: ['Phone'],
    }),
    validator(
      'query',
      v.object({
        CountryCode: v.pipe(v.string(), v.maxCodePoints(2)),
        Quantity: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Phone/IMEI',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get bulk imeis',
      tags: ['Phone'],
    }),
    validator(
      'query',
      v.object({
        Quantity: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Phone/Validate',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Validate a phone number',
      tags: ['Phone'],
    }),
    validator(
      'query',
      v.object({
        telephone: v.pipe(v.string(), v.maxCodePoints(25)),
        CountryCode: v.optional(v.pipe(v.string(), v.maxCodePoints(2))),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/SocialNumber',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Generate a social security number',
      tags: ['SocialNumber'],
    }),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/SocialNumber',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Validate VAT/identity numbers',
      tags: ['SocialNumber'],
    }),
    validator('query', v.object({ idType: IdTypeSchema })),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    validator('json', NumberValidationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Text/Humanize',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Humanize text',
      tags: ['Text'],
    }),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    validator('json', TextDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Text/LoremIpsum',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Generate lorem ipsum',
      tags: ['Text'],
    }),
    validator(
      'query',
      v.object({
        loremType: LoremTypeSchema,
        type: TextTypeSchema,
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Text/Password',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Generate password',
      tags: ['Text'],
    }),
    validator(
      'query',
      v.object({
        length: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 3, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(3),
          v.maxValue(250),
        ),
        hasDigits: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        hasUppercase: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        hasSpecial: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Text/Review',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get reviews (max quantity=500)',
      tags: ['Text'],
    }),
    validator(
      'query',
      v.object({
        product: v.pipe(v.string(), v.maxCodePoints(50)),
        quantity: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(500),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Text/Transform',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Transform text',
      tags: ['Text'],
    }),
    validator(
      'query',
      v.object({
        textActionType: TextActionTypeSchema,
        caseType: v.optional(CaseTypeSchema),
        find: v.optional(v.string()),
        replace: v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    validator('json', TextDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
