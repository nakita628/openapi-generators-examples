import * as z from 'zod'

export const ErrorInvalidIdSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'Additional information about the error',
        examples: ["ID '0A000000B0C9A1234' could not be found (type=MT)"],
      }),
    instance: z
      .string()
      .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    title: z.string().meta({ description: 'Generic error message', examples: ['Invalid ID'] }),
    type: z
      .string()
      .meta({
        description: 'Link to error / remediation options',
        examples: ['https://developer.nexmo.com/api-errors#invalid-id'],
      }),
  })
  .meta({ ref: 'ErrorInvalidId' })

export type ErrorInvalidId = z.infer<typeof ErrorInvalidIdSchema>

export const ErrorInvalidJsonSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'Additional information about the error',
        examples: [
          "Unexpected character ('\"' (code 34)): was expecting comma to separate Object entries",
        ],
      }),
    instance: z
      .string()
      .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    title: z.string().meta({ description: 'Generic error message', examples: ['Invalid JSON'] }),
    type: z
      .string()
      .meta({
        description: 'Link to error / remediation options',
        examples: ['https://developer.nexmo.com/api-errors#invalid-json'],
      }),
  })
  .meta({ description: 'Invalid JSON' })
  .meta({ ref: 'ErrorInvalidJson' })

export type ErrorInvalidJson = z.infer<typeof ErrorInvalidJsonSchema>

export const ErrorPrematureRedactionSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'Additional information about the error',
        examples: ["You must wait 60 minutes before redacting ID '0A000000B0C9A1234'"],
      }),
    instance: z
      .string()
      .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    title: z
      .string()
      .meta({ description: 'Generic error message', examples: ['Premature Redaction'] }),
    type: z
      .string()
      .meta({
        description: 'Link to error / remediation options',
        examples: ['https://developer.nexmo.com/api-errors/redact#premature-redaction'],
      }),
  })
  .meta({ description: 'Premature Redaction' })
  .meta({ ref: 'ErrorPrematureRedaction' })

export type ErrorPrematureRedaction = z.infer<typeof ErrorPrematureRedactionSchema>

export const ErrorThrottledSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'Additional information about the error',
        examples: ['Please wait, then retry your request'],
      }),
    instance: z
      .string()
      .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    title: z.string().meta({ description: 'Generic error message', examples: ['Rate Limit Hit'] }),
    type: z
      .string()
      .meta({
        description: 'Link to error / remediation options',
        examples: ['https://developer.nexmo.com/api-errors/redact#rate-limit'],
      }),
  })
  .meta({ ref: 'ErrorThrottled' })

export type ErrorThrottled = z.infer<typeof ErrorThrottledSchema>

export const ErrorUnauthorizedSchema = z
  .object({
    error_title: z.string().meta({ description: 'Error title', examples: ['Unauthorized'] }),
    type: z
      .string()
      .meta({ description: 'Machine readable error type', examples: ['UNAUTHORIZED'] }),
  })
  .meta({ ref: 'ErrorUnauthorized' })

export type ErrorUnauthorized = z.infer<typeof ErrorUnauthorizedSchema>

export const ErrorUnprovisionedSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'Additional information about the error',
        examples: ['User=ABC123 is not provisioned to redact product=SMS'],
      }),
    instance: z
      .string()
      .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    title: z
      .string()
      .meta({ description: 'Generic error message', examples: ['Authorisation error'] }),
    type: z
      .string()
      .meta({
        description: 'Link to error / remediation options',
        examples: ['https://developer.nexmo.com/api-errors#unprovisioned'],
      }),
  })
  .meta({ description: 'Unprovisioned' })
  .meta({ ref: 'ErrorUnprovisioned' })

export type ErrorUnprovisioned = z.infer<typeof ErrorUnprovisionedSchema>

export const ErrorUnsupportedProductSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'Additional information about the error',
        examples: ['No product corresponding to supplied string sms2!'],
      }),
    instance: z
      .string()
      .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    title: z.string().meta({ description: 'Generic error message', examples: ['Invalid Product'] }),
    type: z
      .string()
      .meta({
        description: 'Link to error / remediation options',
        examples: ['https://developer.nexmo.com/api-errors/redact#invalid-product'],
      }),
  })
  .meta({ description: 'Unsupported Product' })
  .meta({ ref: 'ErrorUnsupportedProduct' })

export type ErrorUnsupportedProduct = z.infer<typeof ErrorUnsupportedProductSchema>

export const RedactTransactionSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The transaction ID to redact',
        examples: ['209ab3c7536542b91e8b5aef032f6861'],
      }),
    product: z
      .enum(['sms', 'voice', 'number-insight', 'verify', 'verify-sdk', 'messages'])
      .meta({ description: 'Product name that the ID provided relates to', examples: ['sms'] }),
    type: z
      .enum(['inbound', 'outbound'])
      .default('outbound')
      .meta({ description: 'Required if redacting SMS data', examples: ['outbound'] }),
  })
  .meta({ ref: 'RedactTransaction' })

export type RedactTransaction = z.infer<typeof RedactTransactionSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
