import { Type, type Static } from 'typebox'

export const _400Schema = Type.Object({
  data: Type.Optional(Type.Object({}, { examples: ['{}'] })),
  message: Type.Optional(Type.String({ examples: ['Your balance is exhausted'] })),
  result: Type.Optional(Type.Integer({ examples: ['400'] })),
})

export type _400 = Static<typeof _400Schema>

export const _401Schema = Type.Object({
  data: Type.Optional(Type.Object({}, { examples: ['{}'] })),
  message: Type.Optional(Type.String({ examples: ['Your package has expired'] })),
  result: Type.Optional(Type.Integer({ examples: ['401'] })),
})

export type _401 = Static<typeof _401Schema>

export const _403Schema = Type.Object({
  data: Type.Optional(Type.Object({}, { examples: ['{}'] })),
  message: Type.Optional(Type.String({ examples: ['Invalid API Key'] })),
  result: Type.Optional(Type.Integer({ examples: ['403'] })),
})

export type _403 = Static<typeof _403Schema>

export const _422Schema = Type.Object({
  data: Type.Optional(Type.Object({}, { examples: ['{}'] })),
  message: Type.Optional(Type.String({ examples: ['API key is missing'] })),
  result: Type.Optional(Type.Integer({ examples: ['422'] })),
})

export type _422 = Static<typeof _422Schema>

export const BalanceResponseSchema = Type.Object({
  data: Type.Optional(
    Type.Object(
      {},
      { examples: [{ bank_balance: 100, basic_balance: 2000, expiry_date: '2021-05-16' }] },
    ),
  ),
  message: Type.Optional(Type.String({ examples: ['SUCCESS'] })),
  result: Type.Optional(Type.Integer({ examples: ['200'] })),
})

export type BalanceResponse = Static<typeof BalanceResponseSchema>

export const IBANResultSchema = Type.Object({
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
})

export type IBANResult = Static<typeof IBANResultSchema>

export const IBANResultBasicSchema = Type.Object({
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
})

export type IBANResultBasic = Static<typeof IBANResultBasicSchema>

export const IbanParamsSchema = Type.String()

export const ApiKeySecuritySecurityScheme = {
  description: 'Your API Key, you can get it from https://ibanapi.com',
  in: 'query',
  name: 'api_key',
  type: 'apiKey',
}
