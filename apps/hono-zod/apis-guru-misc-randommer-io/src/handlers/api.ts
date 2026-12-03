import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
    sValidator('query', z.object({ type: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Card/Types',
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/Countries',
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/CryptoAddress',
    sValidator('query', z.object({ cryptoType: z.string().max(100).exactOptional() })),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/CryptoAddress/Types',
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/Iban/:countryCode',
    sValidator('param', z.object({ countryCode: z.string().max(2) })),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Finance/Vat/Validator',
    sValidator('query', z.object({ country: z.string(), vat: z.string() })),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Misc/Cultures',
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Misc/Random-Address',
    sValidator(
      'query',
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        ),
        culture: z.string().max(100).default('en').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Name',
    sValidator(
      'query',
      z.object({
        nameType: NameTypeSchema,
        quantity: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(5000),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Name/BrandName',
    sValidator('query', z.object({ startingWords: z.string().max(100) })),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Name/BusinessName',
    sValidator(
      'query',
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        ),
        cultureCode: z.string().default('en_US').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Name/Cultures',
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Name/Suggestions',
    sValidator('query', z.object({ startingWords: z.string().max(100) })),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Phone/Countries',
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Phone/Generate',
    sValidator(
      'query',
      z.object({
        CountryCode: z.string().max(2),
        Quantity: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Phone/IMEI',
    sValidator(
      'query',
      z.object({
        Quantity: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Phone/Validate',
    sValidator(
      'query',
      z.object({ telephone: z.string().max(25), CountryCode: z.string().max(2).exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/SocialNumber',
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/SocialNumber',
    sValidator('query', z.object({ idType: IdTypeSchema })),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    sValidator('json', NumberValidationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Text/Humanize',
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    sValidator('json', TextDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Text/LoremIpsum',
    sValidator(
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
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Text/Password',
    sValidator(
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
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Text/Review',
    sValidator(
      'query',
      z.object({
        product: z.string().max(50),
        quantity: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(500),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Text/Transform',
    sValidator(
      'query',
      z.object({
        textActionType: TextActionTypeSchema,
        caseType: CaseTypeSchema.exactOptional(),
        find: z.string().exactOptional(),
        replace: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    sValidator('json', TextDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
