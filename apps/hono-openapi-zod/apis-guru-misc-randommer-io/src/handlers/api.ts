import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('query', z.object({ type: z.string().exactOptional() })),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Card/Types',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available card types',
      tags: ['Card'],
    }),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/Countries',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available countries',
      tags: ['Finance'],
    }),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/CryptoAddress',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get crypto address',
      tags: ['Finance'],
    }),
    validator('query', z.object({ cryptoType: z.string().max(100).exactOptional() })),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/CryptoAddress/Types',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available crypto types',
      tags: ['Finance'],
    }),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/Iban/:countryCode',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get IBAN by countryCode',
      tags: ['Finance'],
    }),
    validator('param', z.object({ countryCode: z.string().max(2) })),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Finance/Vat/Validator',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Finance'] }),
    validator('query', z.object({ country: z.string(), vat: z.string() })),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Misc/Cultures',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Misc'] }),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Misc/Random-Address',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Misc'] }),
    validator(
      'query',
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        ),
        culture: z.string().max(100).default('en').exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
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
      z.object({
        nameType: NameTypeSchema,
        quantity: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(5000),
        ),
      }),
    ),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Name/BrandName',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Generate brand name suggestions',
      tags: ['Name'],
    }),
    validator('query', z.object({ startingWords: z.string().max(100) })),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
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
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        ),
        cultureCode: z.string().default('en_US').exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Name/Cultures',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available cultures',
      tags: ['Name'],
    }),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Name/Suggestions',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get business name suggestions',
      tags: ['Name'],
    }),
    validator('query', z.object({ startingWords: z.string().max(100) })),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Phone/Countries',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available countries',
      tags: ['Phone'],
    }),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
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
      z.object({
        CountryCode: z.string().max(2),
        Quantity: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        ),
      }),
    ),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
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
      z.object({
        Quantity: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        ),
      }),
    ),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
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
      z.object({ telephone: z.string().max(25), CountryCode: z.string().max(2).exactOptional() }),
    ),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/SocialNumber',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Generate a social security number',
      tags: ['SocialNumber'],
    }),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/SocialNumber',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Validate VAT/identity numbers',
      tags: ['SocialNumber'],
    }),
    validator('query', z.object({ idType: IdTypeSchema })),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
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
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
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
      z.object({
        loremType: LoremTypeSchema,
        type: TextTypeSchema,
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(2147483647),
        ),
      }),
    ),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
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
      z.object({
        length: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(3).max(250),
        ),
        hasDigits: z.stringbool(),
        hasUppercase: z.stringbool(),
        hasSpecial: z.stringbool(),
      }),
    ),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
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
      z.object({
        product: z.string().max(50),
        quantity: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(500),
        ),
      }),
    ),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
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
      z.object({
        textActionType: TextActionTypeSchema,
        caseType: CaseTypeSchema.exactOptional(),
        find: z.string().exactOptional(),
        replace: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    validator('json', TextDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
