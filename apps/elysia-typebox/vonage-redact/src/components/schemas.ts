import { t } from 'elysia'

export const ErrorInvalidIdSchema = t.Object({
  detail: t.String({
    example: "ID '0A000000B0C9A1234' could not be found (type=MT)",
    description: 'Additional information about the error',
  }),
  instance: t.String({
    example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
    description: 'Internal Trace ID',
  }),
  title: t.String({ example: 'Invalid ID', description: 'Generic error message' }),
  type: t.String({
    example: 'https://developer.nexmo.com/api-errors#invalid-id',
    description: 'Link to error / remediation options',
  }),
})

export const ErrorInvalidJsonSchema = t.Object(
  {
    detail: t.String({
      example:
        "Unexpected character ('\"' (code 34)): was expecting comma to separate Object entries",
      description: 'Additional information about the error',
    }),
    instance: t.String({
      example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
      description: 'Internal Trace ID',
    }),
    title: t.String({ example: 'Invalid JSON', description: 'Generic error message' }),
    type: t.String({
      example: 'https://developer.nexmo.com/api-errors#invalid-json',
      description: 'Link to error / remediation options',
    }),
  },
  { description: 'Invalid JSON' },
)

export const ErrorPrematureRedactionSchema = t.Object(
  {
    detail: t.String({
      example: "You must wait 60 minutes before redacting ID '0A000000B0C9A1234'",
      description: 'Additional information about the error',
    }),
    instance: t.String({
      example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
      description: 'Internal Trace ID',
    }),
    title: t.String({ example: 'Premature Redaction', description: 'Generic error message' }),
    type: t.String({
      example: 'https://developer.nexmo.com/api-errors/redact#premature-redaction',
      description: 'Link to error / remediation options',
    }),
  },
  { description: 'Premature Redaction' },
)

export const ErrorThrottledSchema = t.Object({
  detail: t.String({
    example: 'Please wait, then retry your request',
    description: 'Additional information about the error',
  }),
  instance: t.String({
    example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
    description: 'Internal Trace ID',
  }),
  title: t.String({ example: 'Rate Limit Hit', description: 'Generic error message' }),
  type: t.String({
    example: 'https://developer.nexmo.com/api-errors/redact#rate-limit',
    description: 'Link to error / remediation options',
  }),
})

export const ErrorUnauthorizedSchema = t.Object({
  error_title: t.String({ example: 'Unauthorized', description: 'Error title' }),
  type: t.String({ example: 'UNAUTHORIZED', description: 'Machine readable error type' }),
})

export const ErrorUnprovisionedSchema = t.Object(
  {
    detail: t.String({
      example: 'User=ABC123 is not provisioned to redact product=SMS',
      description: 'Additional information about the error',
    }),
    instance: t.String({
      example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
      description: 'Internal Trace ID',
    }),
    title: t.String({ example: 'Authorisation error', description: 'Generic error message' }),
    type: t.String({
      example: 'https://developer.nexmo.com/api-errors#unprovisioned',
      description: 'Link to error / remediation options',
    }),
  },
  { description: 'Unprovisioned' },
)

export const ErrorUnsupportedProductSchema = t.Object(
  {
    detail: t.String({
      example: 'No product corresponding to supplied string sms2!',
      description: 'Additional information about the error',
    }),
    instance: t.String({
      example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
      description: 'Internal Trace ID',
    }),
    title: t.String({ example: 'Invalid Product', description: 'Generic error message' }),
    type: t.String({
      example: 'https://developer.nexmo.com/api-errors/redact#invalid-product',
      description: 'Link to error / remediation options',
    }),
  },
  { description: 'Unsupported Product' },
)

export const RedactTransactionSchema = t.Object({
  id: t.String({
    example: '209ab3c7536542b91e8b5aef032f6861',
    description: 'The transaction ID to redact',
  }),
  product: t.UnionEnum(['sms', 'voice', 'number-insight', 'verify', 'verify-sdk', 'messages'], {
    example: 'sms',
    description: 'Product name that the ID provided relates to',
    default: undefined,
  }),
  type: t.UnionEnum(['inbound', 'outbound'], {
    example: 'outbound',
    description: 'Required if redacting SMS data',
    default: 'outbound',
  }),
})
