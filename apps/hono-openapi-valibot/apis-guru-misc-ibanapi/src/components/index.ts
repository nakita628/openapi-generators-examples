import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const _400Schema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.object({}), v.metadata({ examples: ['{}'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Your balance is exhausted'] })),
      result: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['400'] })),
    }),
  ),
  v.metadata({ ref: '400' }),
)

export type _400 = v.InferOutput<typeof _400Schema>

export const _401Schema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.object({}), v.metadata({ examples: ['{}'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Your package has expired'] })),
      result: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['401'] })),
    }),
  ),
  v.metadata({ ref: '401' }),
)

export type _401 = v.InferOutput<typeof _401Schema>

export const _403Schema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.object({}), v.metadata({ examples: ['{}'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Invalid API Key'] })),
      result: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['403'] })),
    }),
  ),
  v.metadata({ ref: '403' }),
)

export type _403 = v.InferOutput<typeof _403Schema>

export const _422Schema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.object({}), v.metadata({ examples: ['{}'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['API key is missing'] })),
      result: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['422'] })),
    }),
  ),
  v.metadata({ ref: '422' }),
)

export type _422 = v.InferOutput<typeof _422Schema>

export const BalanceResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.object({}),
        v.metadata({
          examples: [{ bank_balance: 100, basic_balance: 2000, expiry_date: '2021-05-16' }],
        }),
      ),
      message: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
      result: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['200'] })),
    }),
  ),
  v.metadata({ ref: 'BalanceResponse' }),
)

export type BalanceResponse = v.InferOutput<typeof BalanceResponseSchema>

export const IBANResultSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.object({}),
        v.metadata({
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
        }),
      ),
      expremental: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['0'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Valid IBAN Number'] })),
      result: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['200'] })),
      validations: v.pipe(
        v.array(v.any()),
        v.metadata({
          examples: [
            [
              { message: 'Valid IBAN length', result: 200 },
              { message: 'Valid IBAN Checksum', result: 200 },
            ],
          ],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'IBANResult' }),
)

export type IBANResult = v.InferOutput<typeof IBANResultSchema>

export const IBANResultBasicSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.object({}),
        v.metadata({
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
        }),
      ),
      expremental: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['0'] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['Valid IBAN Number'] })),
      result: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['200'] })),
      validations: v.pipe(
        v.array(v.any()),
        v.metadata({
          examples: [
            [
              { message: 'Valid IBAN length', result: 200 },
              { message: 'Valid IBAN Checksum', result: 200 },
            ],
          ],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'IBANResultBasic' }),
)

export type IBANResultBasic = v.InferOutput<typeof IBANResultBasicSchema>

export const IbanParamsSchema = resolver(v.string())

export const ApiKeySecuritySecurityScheme = {
  description: 'Your API Key, you can get it from https://ibanapi.com',
  in: 'query',
  name: 'api_key',
  type: 'apiKey',
}
