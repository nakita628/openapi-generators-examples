import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const _400Schema = z
  .object({
    data: z
      .object({})
      .meta({ examples: ['{}'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Your balance is exhausted'] })
      .exactOptional(),
    result: z
      .int()
      .meta({ examples: ['400'] })
      .exactOptional(),
  })
  .meta({ ref: '400' })

export type _400 = z.infer<typeof _400Schema>

export const _401Schema = z
  .object({
    data: z
      .object({})
      .meta({ examples: ['{}'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Your package has expired'] })
      .exactOptional(),
    result: z
      .int()
      .meta({ examples: ['401'] })
      .exactOptional(),
  })
  .meta({ ref: '401' })

export type _401 = z.infer<typeof _401Schema>

export const _403Schema = z
  .object({
    data: z
      .object({})
      .meta({ examples: ['{}'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Invalid API Key'] })
      .exactOptional(),
    result: z
      .int()
      .meta({ examples: ['403'] })
      .exactOptional(),
  })
  .meta({ ref: '403' })

export type _403 = z.infer<typeof _403Schema>

export const _422Schema = z
  .object({
    data: z
      .object({})
      .meta({ examples: ['{}'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['API key is missing'] })
      .exactOptional(),
    result: z
      .int()
      .meta({ examples: ['422'] })
      .exactOptional(),
  })
  .meta({ ref: '422' })

export type _422 = z.infer<typeof _422Schema>

export const BalanceResponseSchema = z
  .object({
    data: z
      .object({})
      .meta({ examples: [{ bank_balance: 100, basic_balance: 2000, expiry_date: '2021-05-16' }] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['SUCCESS'] })
      .exactOptional(),
    result: z
      .int()
      .meta({ examples: ['200'] })
      .exactOptional(),
  })
  .meta({ ref: 'BalanceResponse' })

export type BalanceResponse = z.infer<typeof BalanceResponseSchema>

export const IBANResultSchema = z
  .object({
    data: z
      .object({})
      .meta({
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
      })
      .exactOptional(),
    expremental: z
      .int()
      .meta({ examples: ['0'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Valid IBAN Number'] })
      .exactOptional(),
    result: z
      .int()
      .meta({ examples: ['200'] })
      .exactOptional(),
    validations: z
      .array(z.any())
      .meta({
        examples: [
          [
            { message: 'Valid IBAN length', result: 200 },
            { message: 'Valid IBAN Checksum', result: 200 },
          ],
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'IBANResult' })

export type IBANResult = z.infer<typeof IBANResultSchema>

export const IBANResultBasicSchema = z
  .object({
    data: z
      .object({})
      .meta({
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
      })
      .exactOptional(),
    expremental: z
      .int()
      .meta({ examples: ['0'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Valid IBAN Number'] })
      .exactOptional(),
    result: z
      .int()
      .meta({ examples: ['200'] })
      .exactOptional(),
    validations: z
      .array(z.any())
      .meta({
        examples: [
          [
            { message: 'Valid IBAN length', result: 200 },
            { message: 'Valid IBAN Checksum', result: 200 },
          ],
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'IBANResultBasic' })

export type IBANResultBasic = z.infer<typeof IBANResultBasicSchema>

export const IbanParamsSchema = resolver(z.string())

export const ApiKeySecuritySecurityScheme = {
  description: 'Your API Key, you can get it from https://ibanapi.com',
  in: 'query',
  name: 'api_key',
  type: 'apiKey',
}
