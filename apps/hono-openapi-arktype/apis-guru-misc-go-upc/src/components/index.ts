import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CodeSchema = type('string')
  .describe('The standardized product code in UPC/EAN format.')
  .configure({ ref: 'code' })

export type Code = typeof CodeSchema.infer

export const ErrorSchema = type({
  'code?': type('string').describe('The provided code.'),
  'codeType?': type('unknown').describe('The type of code provided.'),
  error: type('string').describe('A human readable error message.'),
}).configure({ ref: 'error' })

export type Error = typeof ErrorSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
