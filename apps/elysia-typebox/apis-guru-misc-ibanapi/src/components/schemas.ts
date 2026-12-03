import { t } from 'elysia'

export const _400Schema = t.Object({
  data: t.Optional(t.Object({}, { example: '{}' })),
  message: t.Optional(t.String({ example: 'Your balance is exhausted' })),
  result: t.Optional(t.Integer({ maximum: 9007199254740991, example: '400' })),
})

export const _401Schema = t.Object({
  data: t.Optional(t.Object({}, { example: '{}' })),
  message: t.Optional(t.String({ example: 'Your package has expired' })),
  result: t.Optional(t.Integer({ maximum: 9007199254740991, example: '401' })),
})

export const _403Schema = t.Object({
  data: t.Optional(t.Object({}, { example: '{}' })),
  message: t.Optional(t.String({ example: 'Invalid API Key' })),
  result: t.Optional(t.Integer({ maximum: 9007199254740991, example: '403' })),
})

export const _422Schema = t.Object({
  data: t.Optional(t.Object({}, { example: '{}' })),
  message: t.Optional(t.String({ example: 'API key is missing' })),
  result: t.Optional(t.Integer({ maximum: 9007199254740991, example: '422' })),
})

export const BalanceResponseSchema = t.Object({
  data: t.Optional(
    t.Object(
      {},
      { example: { bank_balance: 100, basic_balance: 2000, expiry_date: '2021-05-16' } },
    ),
  ),
  message: t.Optional(t.String({ example: 'SUCCESS' })),
  result: t.Optional(t.Integer({ maximum: 9007199254740991, example: '200' })),
})

export const IBANResultSchema = t.Object({
  data: t.Optional(
    t.Object(
      {},
      {
        example: {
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
      },
    ),
  ),
  expremental: t.Optional(t.Integer({ maximum: 9007199254740991, example: '0' })),
  message: t.Optional(t.String({ example: 'Valid IBAN Number' })),
  result: t.Optional(t.Integer({ maximum: 9007199254740991, example: '200' })),
  validations: t.Optional(
    t.Array(t.Unknown(), {
      example: [
        { message: 'Valid IBAN length', result: 200 },
        { message: 'Valid IBAN Checksum', result: 200 },
      ],
    }),
  ),
})

export const IBANResultBasicSchema = t.Object({
  data: t.Optional(
    t.Object(
      {},
      {
        example: {
          bban: '1000001020145685',
          country_code: 'EE',
          country_name: 'Estonia',
          currency_code: 'EUR',
          iso_alpha3: 'EST',
          sepa: [],
          sepa_member: 'Yes',
        },
      },
    ),
  ),
  expremental: t.Optional(t.Integer({ maximum: 9007199254740991, example: '0' })),
  message: t.Optional(t.String({ example: 'Valid IBAN Number' })),
  result: t.Optional(t.Integer({ maximum: 9007199254740991, example: '200' })),
  validations: t.Optional(
    t.Array(t.Unknown(), {
      example: [
        { message: 'Valid IBAN length', result: 200 },
        { message: 'Valid IBAN Checksum', result: 200 },
      ],
    }),
  ),
})
