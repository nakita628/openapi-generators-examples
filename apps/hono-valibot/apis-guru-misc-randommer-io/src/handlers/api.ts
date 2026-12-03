import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
    sValidator('query', v.partial(v.object({ type: v.string() }))),
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Card/Types',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/Countries',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/CryptoAddress',
    sValidator(
      'query',
      v.partial(v.object({ cryptoType: v.pipe(v.string(), v.maxCodePoints(100)) })),
    ),
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/CryptoAddress/Types',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/Iban/:countryCode',
    sValidator('param', v.object({ countryCode: v.pipe(v.string(), v.maxCodePoints(2)) })),
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Finance/Vat/Validator',
    sValidator('query', v.object({ country: v.string(), vat: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Misc/Cultures',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Misc/Random-Address',
    sValidator(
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
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Name',
    sValidator(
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
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Name/BrandName',
    sValidator('query', v.object({ startingWords: v.pipe(v.string(), v.maxCodePoints(100)) })),
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Name/BusinessName',
    sValidator(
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
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Name/Cultures',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Name/Suggestions',
    sValidator('query', v.object({ startingWords: v.pipe(v.string(), v.maxCodePoints(100)) })),
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Phone/Countries',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Phone/Generate',
    sValidator(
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
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Phone/IMEI',
    sValidator(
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
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Phone/Validate',
    sValidator(
      'query',
      v.object({
        telephone: v.pipe(v.string(), v.maxCodePoints(25)),
        CountryCode: v.optional(v.pipe(v.string(), v.maxCodePoints(2))),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/SocialNumber',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/SocialNumber',
    sValidator('query', v.object({ idType: IdTypeSchema })),
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', NumberValidationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Text/Humanize',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', TextDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Text/LoremIpsum',
    sValidator(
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
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Text/Password',
    sValidator(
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
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Text/Review',
    sValidator(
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
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Text/Transform',
    sValidator(
      'query',
      v.object({
        textActionType: TextActionTypeSchema,
        caseType: v.optional(CaseTypeSchema),
        find: v.optional(v.string()),
        replace: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', TextDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
