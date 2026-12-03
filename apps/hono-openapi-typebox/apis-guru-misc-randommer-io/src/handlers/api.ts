import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const apiHandler = new Hono()
  .get(
    '/api/Card',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get Card',
      tags: ['Card'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ type: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Card/Types',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available card types',
      tags: ['Card'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/Countries',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available countries',
      tags: ['Finance'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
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
      toStandardSchemaV1(
        Type.Object({ cryptoType: Type.Optional(Type.String({ maxLength: 100 })) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Finance/CryptoAddress/Types',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available crypto types',
      tags: ['Finance'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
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
      toStandardSchemaV1(Type.Object({ countryCode: Type.String({ maxLength: 2 }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Finance/Vat/Validator',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Finance'] }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ country: Type.String(), vat: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Misc/Cultures',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Misc'] }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Misc/Random-Address',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Misc'] }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          number: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          culture: Type.Optional(Type.String({ maxLength: 100, default: 'en' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          nameType: NameTypeSchema,
          quantity: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 5000,
              () => 'must be <= 5000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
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
      toStandardSchemaV1(Type.Object({ startingWords: Type.String({ maxLength: 100 }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          number: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          cultureCode: Type.Optional(Type.String({ default: 'en_US' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Name/Cultures',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available cultures',
      tags: ['Name'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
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
      toStandardSchemaV1(Type.Object({ startingWords: Type.String({ maxLength: 100 }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Phone/Countries',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Get available countries',
      tags: ['Phone'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          CountryCode: Type.String({ maxLength: 2 }),
          Quantity: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          Quantity: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          telephone: Type.String({ maxLength: 25 }),
          CountryCode: Type.Optional(Type.String({ maxLength: 2 })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/SocialNumber',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Generate a social security number',
      tags: ['SocialNumber'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/SocialNumber',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Validate VAT/identity numbers',
      tags: ['SocialNumber'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ idType: IdTypeSchema }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(NumberValidationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Text/Humanize',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Humanize text',
      tags: ['Text'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(TextDtoSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          loremType: LoremTypeSchema,
          type: TextTypeSchema,
          number: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          length: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 3,
                () => 'must be >= 3',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          hasDigits: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          hasUppercase: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          hasSpecial: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          product: Type.String({ maxLength: 50 }),
          quantity: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          textActionType: TextActionTypeSchema,
          caseType: Type.Optional(CaseTypeSchema),
          find: Type.Optional(Type.String()),
          replace: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(TextDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
