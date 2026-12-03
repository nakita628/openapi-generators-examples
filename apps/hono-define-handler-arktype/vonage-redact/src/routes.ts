import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorInvalidIdSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
})

export type ErrorInvalidId = typeof ErrorInvalidIdSchema.infer

export const ErrorInvalidJsonSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
}).describe('Invalid JSON')

export type ErrorInvalidJson = typeof ErrorInvalidJsonSchema.infer

export const ErrorPrematureRedactionSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
}).describe('Premature Redaction')

export type ErrorPrematureRedaction = typeof ErrorPrematureRedactionSchema.infer

export const ErrorThrottledSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
})

export type ErrorThrottled = typeof ErrorThrottledSchema.infer

export const ErrorUnauthorizedSchema = type({
  error_title: type('string').describe('Error title'),
  type: type('string').describe('Machine readable error type'),
})

export type ErrorUnauthorized = typeof ErrorUnauthorizedSchema.infer

export const ErrorUnprovisionedSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
}).describe('Unprovisioned')

export type ErrorUnprovisioned = typeof ErrorUnprovisionedSchema.infer

export const ErrorUnsupportedProductSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
}).describe('Unsupported Product')

export type ErrorUnsupportedProduct = typeof ErrorUnsupportedProductSchema.infer

export const RedactTransactionSchema = type({
  id: type('string').describe('The transaction ID to redact'),
  product: type(
    "'sms' | 'voice' | 'number-insight' | 'verify' | 'verify-sdk' | 'messages'",
  ).describe('Product name that the ID provided relates to'),
  type: type("'inbound' | 'outbound'").describe('Required if redacting SMS data'),
})

export type RedactTransaction = typeof RedactTransactionSchema.infer

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const postTransactionHandler = defineHandler({
  json: { '~standard': RedactTransactionSchema['~standard'] },
})
