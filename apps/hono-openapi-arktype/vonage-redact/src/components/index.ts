import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ErrorInvalidIdSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
}).configure({ ref: 'ErrorInvalidId' })

export type ErrorInvalidId = typeof ErrorInvalidIdSchema.infer

export const ErrorInvalidJsonSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
})
  .describe('Invalid JSON')
  .configure({ ref: 'ErrorInvalidJson' })

export type ErrorInvalidJson = typeof ErrorInvalidJsonSchema.infer

export const ErrorPrematureRedactionSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
})
  .describe('Premature Redaction')
  .configure({ ref: 'ErrorPrematureRedaction' })

export type ErrorPrematureRedaction = typeof ErrorPrematureRedactionSchema.infer

export const ErrorThrottledSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
}).configure({ ref: 'ErrorThrottled' })

export type ErrorThrottled = typeof ErrorThrottledSchema.infer

export const ErrorUnauthorizedSchema = type({
  error_title: type('string').describe('Error title'),
  type: type('string').describe('Machine readable error type'),
}).configure({ ref: 'ErrorUnauthorized' })

export type ErrorUnauthorized = typeof ErrorUnauthorizedSchema.infer

export const ErrorUnprovisionedSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
})
  .describe('Unprovisioned')
  .configure({ ref: 'ErrorUnprovisioned' })

export type ErrorUnprovisioned = typeof ErrorUnprovisionedSchema.infer

export const ErrorUnsupportedProductSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
})
  .describe('Unsupported Product')
  .configure({ ref: 'ErrorUnsupportedProduct' })

export type ErrorUnsupportedProduct = typeof ErrorUnsupportedProductSchema.infer

export const RedactTransactionSchema = type({
  id: type('string').describe('The transaction ID to redact'),
  product: type(
    "'sms' | 'voice' | 'number-insight' | 'verify' | 'verify-sdk' | 'messages'",
  ).describe('Product name that the ID provided relates to'),
  type: type("'inbound' | 'outbound'").describe('Required if redacting SMS data'),
}).configure({ ref: 'RedactTransaction' })

export type RedactTransaction = typeof RedactTransactionSchema.infer

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
