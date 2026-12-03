import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const _400Schema = Type.Object(
  {
    data: Type.Optional(Type.Object({}, { examples: ['{}'] })),
    message: Type.Optional(Type.String({ examples: ['Your balance is exhausted'] })),
    result: Type.Optional(Type.Integer({ examples: ['400'] })),
  },
  { ref: '400' },
)

export type _400 = Static<typeof _400Schema>

export const _401Schema = Type.Object(
  {
    data: Type.Optional(Type.Object({}, { examples: ['{}'] })),
    message: Type.Optional(Type.String({ examples: ['Your package has expired'] })),
    result: Type.Optional(Type.Integer({ examples: ['401'] })),
  },
  { ref: '401' },
)

export type _401 = Static<typeof _401Schema>

export const _403Schema = Type.Object(
  {
    data: Type.Optional(Type.Object({}, { examples: ['{}'] })),
    message: Type.Optional(Type.String({ examples: ['Invalid API Key'] })),
    result: Type.Optional(Type.Integer({ examples: ['403'] })),
  },
  { ref: '403' },
)

export type _403 = Static<typeof _403Schema>

export const _422Schema = Type.Object(
  {
    data: Type.Optional(Type.Object({}, { examples: ['{}'] })),
    message: Type.Optional(Type.String({ examples: ['API key is missing'] })),
    result: Type.Optional(Type.Integer({ examples: ['422'] })),
  },
  { ref: '422' },
)

export type _422 = Static<typeof _422Schema>

export const BalanceResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object(
        {},
        { examples: [{ bank_balance: 100, basic_balance: 2000, expiry_date: '2021-05-16' }] },
      ),
    ),
    message: Type.Optional(Type.String({ examples: ['SUCCESS'] })),
    result: Type.Optional(Type.Integer({ examples: ['200'] })),
  },
  { ref: 'BalanceResponse' },
)

export type BalanceResponse = Static<typeof BalanceResponseSchema>

export const IBANResultSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object(
        {},
        {
          examples: [
            {
              bank: {
                address: 'TORNIMAE 2 FLOOR 10',
                bank_name: 'AS SEB PANK',
                bic: 'EEUHEE2X',
                city: 'TALLINN',
                phone: '',
                state: '',
                zip: '15010',
              },
              bank_account: '00102014568',
              bban: '1000001020145685',
              country_code: 'EE',
              country_name: 'Estonia',
              currency_code: 'EUR',
              iso_alpha3: 'EST',
              sepa: {
                sepa_b2b: 'No',
                sepa_card_clearing: 'No',
                sepa_credit_transfer: 'Yes',
                sepa_direct_debit: 'No',
                sepa_sdd_core: 'No',
              },
              sepa_member: 'Yes',
            },
          ],
        },
      ),
    ),
    expremental: Type.Optional(Type.Integer({ examples: ['0'] })),
    message: Type.Optional(Type.String({ examples: ['Valid IBAN Number'] })),
    result: Type.Optional(Type.Integer({ examples: ['200'] })),
    validations: Type.Optional(
      Type.Array(Type.Any(), {
        examples: [
          [
            { message: 'Valid IBAN length', result: 200 },
            { message: 'Valid IBAN Checksum', result: 200 },
          ],
        ],
      }),
    ),
  },
  { ref: 'IBANResult' },
)

export type IBANResult = Static<typeof IBANResultSchema>

export const IBANResultBasicSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object(
        {},
        {
          examples: [
            {
              bban: '1000001020145685',
              country_code: 'EE',
              country_name: 'Estonia',
              currency_code: 'EUR',
              iso_alpha3: 'EST',
              sepa: [],
              sepa_member: 'Yes',
            },
          ],
        },
      ),
    ),
    expremental: Type.Optional(Type.Integer({ examples: ['0'] })),
    message: Type.Optional(Type.String({ examples: ['Valid IBAN Number'] })),
    result: Type.Optional(Type.Integer({ examples: ['200'] })),
    validations: Type.Optional(
      Type.Array(Type.Any(), {
        examples: [
          [
            { message: 'Valid IBAN length', result: 200 },
            { message: 'Valid IBAN Checksum', result: 200 },
          ],
        ],
      }),
    ),
  },
  { ref: 'IBANResultBasic' },
)

export type IBANResultBasic = Static<typeof IBANResultBasicSchema>

export const IbanParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const ApiKeySecuritySecurityScheme = {
  description: 'Your API Key, you can get it from https://ibanapi.com',
  in: 'query',
  name: 'api_key',
  type: 'apiKey',
}
