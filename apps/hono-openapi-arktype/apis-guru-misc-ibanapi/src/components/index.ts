import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const _400Schema = type({
  'data?': type({}),
  'message?': 'string',
  'result?': 'number.integer',
}).configure({ ref: '400' })

export type _400 = typeof _400Schema.infer

export const _401Schema = type({
  'data?': type({}),
  'message?': 'string',
  'result?': 'number.integer',
}).configure({ ref: '401' })

export type _401 = typeof _401Schema.infer

export const _403Schema = type({
  'data?': type({}),
  'message?': 'string',
  'result?': 'number.integer',
}).configure({ ref: '403' })

export type _403 = typeof _403Schema.infer

export const _422Schema = type({
  'data?': type({}),
  'message?': 'string',
  'result?': 'number.integer',
}).configure({ ref: '422' })

export type _422 = typeof _422Schema.infer

export const BalanceResponseSchema = type({
  'data?': type({}),
  'message?': 'string',
  'result?': 'number.integer',
}).configure({ ref: 'BalanceResponse' })

export type BalanceResponse = typeof BalanceResponseSchema.infer

export const IBANResultSchema = type({
  'data?': type({}),
  'expremental?': 'number.integer',
  'message?': 'string',
  'result?': 'number.integer',
  'validations?': 'unknown[]',
}).configure({ ref: 'IBANResult' })

export type IBANResult = typeof IBANResultSchema.infer

export const IBANResultBasicSchema = type({
  'data?': type({}),
  'expremental?': 'number.integer',
  'message?': 'string',
  'result?': 'number.integer',
  'validations?': 'unknown[]',
}).configure({ ref: 'IBANResultBasic' })

export type IBANResultBasic = typeof IBANResultBasicSchema.infer

export const IbanParamsSchema = resolver(type('string'))

export const ApiKeySecuritySecurityScheme = {
  description: 'Your API Key, you can get it from https://ibanapi.com',
  in: 'query',
  name: 'api_key',
  type: 'apiKey',
}
