import { Effect, Schema } from 'effect'

export const ErrorInvalidIdSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'Additional information about the error',
    jsonSchemaExamples: ["ID '0A000000B0C9A1234' could not be found (type=MT)"],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  title: Schema.String.annotate({
    description: 'Generic error message',
    jsonSchemaExamples: ['Invalid ID'],
  }),
  type: Schema.String.annotate({
    description: 'Link to error / remediation options',
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors#invalid-id'],
  }),
}).annotate({ identifier: 'ErrorInvalidId' })

export type ErrorInvalidId = Schema.Schema.Type<typeof ErrorInvalidIdSchema>

export const ErrorInvalidJsonSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'Additional information about the error',
    jsonSchemaExamples: [
      "Unexpected character ('\"' (code 34)): was expecting comma to separate Object entries",
    ],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  title: Schema.String.annotate({
    description: 'Generic error message',
    jsonSchemaExamples: ['Invalid JSON'],
  }),
  type: Schema.String.annotate({
    description: 'Link to error / remediation options',
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors#invalid-json'],
  }),
})
  .annotate({ description: 'Invalid JSON' })
  .annotate({ identifier: 'ErrorInvalidJson' })

export type ErrorInvalidJson = Schema.Schema.Type<typeof ErrorInvalidJsonSchema>

export const ErrorPrematureRedactionSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'Additional information about the error',
    jsonSchemaExamples: ["You must wait 60 minutes before redacting ID '0A000000B0C9A1234'"],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  title: Schema.String.annotate({
    description: 'Generic error message',
    jsonSchemaExamples: ['Premature Redaction'],
  }),
  type: Schema.String.annotate({
    description: 'Link to error / remediation options',
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors/redact#premature-redaction'],
  }),
})
  .annotate({ description: 'Premature Redaction' })
  .annotate({ identifier: 'ErrorPrematureRedaction' })

export type ErrorPrematureRedaction = Schema.Schema.Type<typeof ErrorPrematureRedactionSchema>

export const ErrorThrottledSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'Additional information about the error',
    jsonSchemaExamples: ['Please wait, then retry your request'],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  title: Schema.String.annotate({
    description: 'Generic error message',
    jsonSchemaExamples: ['Rate Limit Hit'],
  }),
  type: Schema.String.annotate({
    description: 'Link to error / remediation options',
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors/redact#rate-limit'],
  }),
}).annotate({ identifier: 'ErrorThrottled' })

export type ErrorThrottled = Schema.Schema.Type<typeof ErrorThrottledSchema>

export const ErrorUnauthorizedSchema = Schema.Struct({
  error_title: Schema.String.annotate({
    description: 'Error title',
    jsonSchemaExamples: ['Unauthorized'],
  }),
  type: Schema.String.annotate({
    description: 'Machine readable error type',
    jsonSchemaExamples: ['UNAUTHORIZED'],
  }),
}).annotate({ identifier: 'ErrorUnauthorized' })

export type ErrorUnauthorized = Schema.Schema.Type<typeof ErrorUnauthorizedSchema>

export const ErrorUnprovisionedSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'Additional information about the error',
    jsonSchemaExamples: ['User=ABC123 is not provisioned to redact product=SMS'],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  title: Schema.String.annotate({
    description: 'Generic error message',
    jsonSchemaExamples: ['Authorisation error'],
  }),
  type: Schema.String.annotate({
    description: 'Link to error / remediation options',
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors#unprovisioned'],
  }),
})
  .annotate({ description: 'Unprovisioned' })
  .annotate({ identifier: 'ErrorUnprovisioned' })

export type ErrorUnprovisioned = Schema.Schema.Type<typeof ErrorUnprovisionedSchema>

export const ErrorUnsupportedProductSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'Additional information about the error',
    jsonSchemaExamples: ['No product corresponding to supplied string sms2!'],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  title: Schema.String.annotate({
    description: 'Generic error message',
    jsonSchemaExamples: ['Invalid Product'],
  }),
  type: Schema.String.annotate({
    description: 'Link to error / remediation options',
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors/redact#invalid-product'],
  }),
})
  .annotate({ description: 'Unsupported Product' })
  .annotate({ identifier: 'ErrorUnsupportedProduct' })

export type ErrorUnsupportedProduct = Schema.Schema.Type<typeof ErrorUnsupportedProductSchema>

export const RedactTransactionSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The transaction ID to redact',
    jsonSchemaExamples: ['209ab3c7536542b91e8b5aef032f6861'],
  }),
  product: Schema.Literals([
    'sms',
    'voice',
    'number-insight',
    'verify',
    'verify-sdk',
    'messages',
  ]).annotate({
    description: 'Product name that the ID provided relates to',
    jsonSchemaExamples: ['sms'],
  }),
  type: Schema.Literals(['inbound', 'outbound'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('outbound')))
    .annotate({ description: 'Required if redacting SMS data', jsonSchemaExamples: ['outbound'] }),
}).annotate({ identifier: 'RedactTransaction' })

export type RedactTransaction = Schema.Schema.Type<typeof RedactTransactionSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
