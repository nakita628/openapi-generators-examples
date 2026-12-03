import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const _400Schema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: ['{}'] })),
  message: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Your balance is exhausted'] }),
  ),
  result: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['400'] }),
  ),
})

export type _400 = Schema.Schema.Type<typeof _400Schema>

export const _401Schema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: ['{}'] })),
  message: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Your package has expired'] }),
  ),
  result: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['401'] }),
  ),
})

export type _401 = Schema.Schema.Type<typeof _401Schema>

export const _403Schema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: ['{}'] })),
  message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Invalid API Key'] })),
  result: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['403'] }),
  ),
})

export type _403 = Schema.Schema.Type<typeof _403Schema>

export const _422Schema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: ['{}'] })),
  message: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['API key is missing'] }),
  ),
  result: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['422'] }),
  ),
})

export type _422 = Schema.Schema.Type<typeof _422Schema>

export const BalanceResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      jsonSchemaExamples: [{ bank_balance: 100, basic_balance: 2000, expiry_date: '2021-05-16' }],
    }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SUCCESS'] })),
  result: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['200'] }),
  ),
})

export type BalanceResponse = Schema.Schema.Type<typeof BalanceResponseSchema>

export const IBANResultSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      jsonSchemaExamples: [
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
    }),
  ),
  expremental: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['0'] }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Valid IBAN Number'] }),
  ),
  result: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['200'] }),
  ),
  validations: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      jsonSchemaExamples: [
        [
          { message: 'Valid IBAN length', result: 200 },
          { message: 'Valid IBAN Checksum', result: 200 },
        ],
      ],
    }),
  ),
})

export type IBANResult = Schema.Schema.Type<typeof IBANResultSchema>

export const IBANResultBasicSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      jsonSchemaExamples: [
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
    }),
  ),
  expremental: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['0'] }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Valid IBAN Number'] }),
  ),
  result: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['200'] }),
  ),
  validations: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      jsonSchemaExamples: [
        [
          { message: 'Valid IBAN length', result: 200 },
          { message: 'Valid IBAN Checksum', result: 200 },
        ],
      ],
    }),
  ),
})

export type IBANResultBasic = Schema.Schema.Type<typeof IBANResultBasicSchema>

export const IbanParamsSchema = Schema.String

export const ApiKeySecuritySecurityScheme = {
  description: 'Your API Key, you can get it from https://ibanapi.com',
  in: 'query',
  name: 'api_key',
  type: 'apiKey',
}

export const getBalanceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(BalanceResponseSchema),
})

export const getValidateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ iban: Schema.String })),
  response: Schema.toStandardSchemaV1(IBANResultSchema),
})

export const getValidateBasicHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ iban: Schema.String })),
  response: Schema.toStandardSchemaV1(IBANResultBasicSchema),
})
