import { type } from 'arktype'

export const CodeSchema = type('string').describe(
  'The standardized product code in UPC/EAN format.',
)

export type Code = typeof CodeSchema.infer

export const ErrorSchema = type({
  'code?': type('string').describe('The provided code.'),
  'codeType?': type('unknown').describe('The type of code provided.'),
  error: type('string').describe('A human readable error message.'),
})

export type Error = typeof ErrorSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
