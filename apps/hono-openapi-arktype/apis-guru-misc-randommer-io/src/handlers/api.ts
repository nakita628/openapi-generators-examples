import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('query', type({ 'type?': 'string' })),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Card/Types',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available card types',
      tags: ['Card'],
    }),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/Countries',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available countries',
      tags: ['Finance'],
    }),
    validator('header', type({ 'x-api-key?': 'string' })),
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
      type({
        'cryptoType?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/CryptoAddress/Types',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available crypto types',
      tags: ['Finance'],
    }),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/Iban/:countryCode',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get IBAN by countryCode',
      tags: ['Finance'],
    }),
    validator(
      'param',
      type({
        countryCode: type('string').narrow(
          (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
        ),
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Finance/Vat/Validator',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Finance'] }),
    validator('query', type({ country: 'string', vat: 'string' })),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Misc/Cultures',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Misc'] }),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Misc/Random-Address',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Misc'] }),
    validator(
      'query',
      type({
        number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'culture?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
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
      type({
        nameType: NameTypeSchema,
        quantity: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 5000',
          ),
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Name/BrandName',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Generate brand name suggestions',
      tags: ['Name'],
    }),
    validator(
      'query',
      type({
        startingWords: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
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
      type({
        number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'cultureCode?': 'string',
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Name/Cultures',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available cultures',
      tags: ['Name'],
    }),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Name/Suggestions',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get business name suggestions',
      tags: ['Name'],
    }),
    validator(
      'query',
      type({
        startingWords: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Phone/Countries',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available countries',
      tags: ['Phone'],
    }),
    validator('header', type({ 'x-api-key?': 'string' })),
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
      type({
        CountryCode: type('string').narrow(
          (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
        ),
        Quantity: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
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
      type({
        Quantity: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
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
      type({
        telephone: type('string').narrow(
          (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
        ),
        'CountryCode?': type('string').narrow(
          (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
        ),
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/SocialNumber',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Generate a social security number',
      tags: ['SocialNumber'],
    }),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/SocialNumber',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Validate VAT/identity numbers',
      tags: ['SocialNumber'],
    }),
    validator('query', type({ idType: IdTypeSchema })),
    validator('header', type({ 'x-api-key?': 'string' })),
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
    validator('header', type({ 'x-api-key?': 'string' })),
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
      type({
        loremType: LoremTypeSchema,
        type: TextTypeSchema,
        number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
          ),
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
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
      type({
        length: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 3 & number.integer <= 250',
          ),
        hasDigits: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        hasUppercase: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        hasSpecial: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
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
      type({
        product: type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        quantity: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
          ),
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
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
      type({
        textActionType: TextActionTypeSchema,
        'caseType?': CaseTypeSchema,
        'find?': 'string',
        'replace?': 'string',
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
    validator('json', TextDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
