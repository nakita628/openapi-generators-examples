import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const _400Schema = type({
  'data?': type({}),
  'message?': 'string',
  'result?': 'number.integer',
})

export type _400 = typeof _400Schema.infer

export const _401Schema = type({
  'data?': type({}),
  'message?': 'string',
  'result?': 'number.integer',
})

export type _401 = typeof _401Schema.infer

export const _403Schema = type({
  'data?': type({}),
  'message?': 'string',
  'result?': 'number.integer',
})

export type _403 = typeof _403Schema.infer

export const _422Schema = type({
  'data?': type({}),
  'message?': 'string',
  'result?': 'number.integer',
})

export type _422 = typeof _422Schema.infer

export const BalanceResponseSchema = type({
  'data?': type({}),
  'message?': 'string',
  'result?': 'number.integer',
})

export type BalanceResponse = typeof BalanceResponseSchema.infer

export const IBANResultSchema = type({
  'data?': type({}),
  'expremental?': 'number.integer',
  'message?': 'string',
  'result?': 'number.integer',
  'validations?': 'unknown[]',
})

export type IBANResult = typeof IBANResultSchema.infer

export const IBANResultBasicSchema = type({
  'data?': type({}),
  'expremental?': 'number.integer',
  'message?': 'string',
  'result?': 'number.integer',
  'validations?': 'unknown[]',
})

export type IBANResultBasic = typeof IBANResultBasicSchema.infer

export const IbanParamsSchema = type('string')

export const ApiKeySecuritySecurityScheme = {
  description: 'Your API Key, you can get it from https://ibanapi.com',
  in: 'query',
  name: 'api_key',
  type: 'apiKey',
}

export const getBalanceHandler = defineHandler({
  response: { '~standard': BalanceResponseSchema['~standard'] },
})

export const getValidateHandler = defineHandler({
  query: { '~standard': type({ iban: 'string' })['~standard'] },
  response: { '~standard': IBANResultSchema['~standard'] },
})

export const getValidateBasicHandler = defineHandler({
  query: { '~standard': type({ iban: 'string' })['~standard'] },
  response: { '~standard': IBANResultBasicSchema['~standard'] },
})
