import { type } from 'arktype'

export const _400Schema = type({
  'data?': type({}),
  'message?': 'string',
  'result?': 'number.integer',
})

export type _400Schema = typeof _400Schema.infer

export const _401Schema = type({
  'data?': type({}),
  'message?': 'string',
  'result?': 'number.integer',
})

export type _401Schema = typeof _401Schema.infer

export const _403Schema = type({
  'data?': type({}),
  'message?': 'string',
  'result?': 'number.integer',
})

export type _403Schema = typeof _403Schema.infer

export const _422Schema = type({
  'data?': type({}),
  'message?': 'string',
  'result?': 'number.integer',
})

export type _422Schema = typeof _422Schema.infer

export const BalanceResponseSchema = type({
  'data?': type({}),
  'message?': 'string',
  'result?': 'number.integer',
})

export type BalanceResponseSchema = typeof BalanceResponseSchema.infer

export const IBANResultSchema = type({
  'data?': type({}),
  'expremental?': 'number.integer',
  'message?': 'string',
  'result?': 'number.integer',
  'validations?': 'unknown[]',
})

export type IBANResultSchema = typeof IBANResultSchema.infer

export const IBANResultBasicSchema = type({
  'data?': type({}),
  'expremental?': 'number.integer',
  'message?': 'string',
  'result?': 'number.integer',
  'validations?': 'unknown[]',
})

export type IBANResultBasicSchema = typeof IBANResultBasicSchema.infer
