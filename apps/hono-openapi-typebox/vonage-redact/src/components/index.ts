import { Type, type Static } from 'typebox'

export const ErrorInvalidIdSchema = Type.Object(
  {
    detail: Type.String({
      description: 'Additional information about the error',
      examples: ["ID '0A000000B0C9A1234' could not be found (type=MT)"],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({ description: 'Generic error message', examples: ['Invalid ID'] }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors#invalid-id'],
    }),
  },
  { ref: 'ErrorInvalidId' },
)

export type ErrorInvalidId = Static<typeof ErrorInvalidIdSchema>

export const ErrorInvalidJsonSchema = Type.Object(
  {
    detail: Type.String({
      description: 'Additional information about the error',
      examples: [
        "Unexpected character ('\"' (code 34)): was expecting comma to separate Object entries",
      ],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({ description: 'Generic error message', examples: ['Invalid JSON'] }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors#invalid-json'],
    }),
  },
  { ref: 'ErrorInvalidJson', description: 'Invalid JSON' },
)

export type ErrorInvalidJson = Static<typeof ErrorInvalidJsonSchema>

export const ErrorPrematureRedactionSchema = Type.Object(
  {
    detail: Type.String({
      description: 'Additional information about the error',
      examples: ["You must wait 60 minutes before redacting ID '0A000000B0C9A1234'"],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({ description: 'Generic error message', examples: ['Premature Redaction'] }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors/redact#premature-redaction'],
    }),
  },
  { ref: 'ErrorPrematureRedaction', description: 'Premature Redaction' },
)

export type ErrorPrematureRedaction = Static<typeof ErrorPrematureRedactionSchema>

export const ErrorThrottledSchema = Type.Object(
  {
    detail: Type.String({
      description: 'Additional information about the error',
      examples: ['Please wait, then retry your request'],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({ description: 'Generic error message', examples: ['Rate Limit Hit'] }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors/redact#rate-limit'],
    }),
  },
  { ref: 'ErrorThrottled' },
)

export type ErrorThrottled = Static<typeof ErrorThrottledSchema>

export const ErrorUnauthorizedSchema = Type.Object(
  {
    error_title: Type.String({ description: 'Error title', examples: ['Unauthorized'] }),
    type: Type.String({ description: 'Machine readable error type', examples: ['UNAUTHORIZED'] }),
  },
  { ref: 'ErrorUnauthorized' },
)

export type ErrorUnauthorized = Static<typeof ErrorUnauthorizedSchema>

export const ErrorUnprovisionedSchema = Type.Object(
  {
    detail: Type.String({
      description: 'Additional information about the error',
      examples: ['User=ABC123 is not provisioned to redact product=SMS'],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({ description: 'Generic error message', examples: ['Authorisation error'] }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors#unprovisioned'],
    }),
  },
  { ref: 'ErrorUnprovisioned', description: 'Unprovisioned' },
)

export type ErrorUnprovisioned = Static<typeof ErrorUnprovisionedSchema>

export const ErrorUnsupportedProductSchema = Type.Object(
  {
    detail: Type.String({
      description: 'Additional information about the error',
      examples: ['No product corresponding to supplied string sms2!'],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({ description: 'Generic error message', examples: ['Invalid Product'] }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors/redact#invalid-product'],
    }),
  },
  { ref: 'ErrorUnsupportedProduct', description: 'Unsupported Product' },
)

export type ErrorUnsupportedProduct = Static<typeof ErrorUnsupportedProductSchema>

export const RedactTransactionSchema = Type.Object(
  {
    id: Type.String({
      description: 'The transaction ID to redact',
      examples: ['209ab3c7536542b91e8b5aef032f6861'],
    }),
    product: Type.Union(
      [
        Type.Literal('sms'),
        Type.Literal('voice'),
        Type.Literal('number-insight'),
        Type.Literal('verify'),
        Type.Literal('verify-sdk'),
        Type.Literal('messages'),
      ],
      { description: 'Product name that the ID provided relates to', examples: ['sms'] },
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
        description: 'Required if redacting SMS data',
        examples: ['outbound'],
        default: 'outbound',
      }),
    ),
  },
  { ref: 'RedactTransaction' },
)

export type RedactTransaction = Static<typeof RedactTransactionSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
