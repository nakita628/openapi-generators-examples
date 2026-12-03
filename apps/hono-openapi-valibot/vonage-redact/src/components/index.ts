import * as v from 'valibot'

export const ErrorInvalidIdSchema = v.pipe(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description('Additional information about the error'),
      v.metadata({ examples: ["ID '0A000000B0C9A1234' could not be found (type=MT)"] }),
    ),
    instance: v.pipe(
      v.string(),
      v.description('Internal Trace ID'),
      v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Generic error message'),
      v.metadata({ examples: ['Invalid ID'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Link to error / remediation options'),
      v.metadata({ examples: ['https://developer.nexmo.com/api-errors#invalid-id'] }),
    ),
  }),
  v.metadata({ ref: 'ErrorInvalidId' }),
)

export type ErrorInvalidId = v.InferOutput<typeof ErrorInvalidIdSchema>

export const ErrorInvalidJsonSchema = v.pipe(
  v.pipe(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description('Additional information about the error'),
        v.metadata({
          examples: [
            "Unexpected character ('\"' (code 34)): was expecting comma to separate Object entries",
          ],
        }),
      ),
      instance: v.pipe(
        v.string(),
        v.description('Internal Trace ID'),
        v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Generic error message'),
        v.metadata({ examples: ['Invalid JSON'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Link to error / remediation options'),
        v.metadata({ examples: ['https://developer.nexmo.com/api-errors#invalid-json'] }),
      ),
    }),
    v.description('Invalid JSON'),
  ),
  v.metadata({ ref: 'ErrorInvalidJson' }),
)

export type ErrorInvalidJson = v.InferOutput<typeof ErrorInvalidJsonSchema>

export const ErrorPrematureRedactionSchema = v.pipe(
  v.pipe(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description('Additional information about the error'),
        v.metadata({
          examples: ["You must wait 60 minutes before redacting ID '0A000000B0C9A1234'"],
        }),
      ),
      instance: v.pipe(
        v.string(),
        v.description('Internal Trace ID'),
        v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Generic error message'),
        v.metadata({ examples: ['Premature Redaction'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Link to error / remediation options'),
        v.metadata({
          examples: ['https://developer.nexmo.com/api-errors/redact#premature-redaction'],
        }),
      ),
    }),
    v.description('Premature Redaction'),
  ),
  v.metadata({ ref: 'ErrorPrematureRedaction' }),
)

export type ErrorPrematureRedaction = v.InferOutput<typeof ErrorPrematureRedactionSchema>

export const ErrorThrottledSchema = v.pipe(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description('Additional information about the error'),
      v.metadata({ examples: ['Please wait, then retry your request'] }),
    ),
    instance: v.pipe(
      v.string(),
      v.description('Internal Trace ID'),
      v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Generic error message'),
      v.metadata({ examples: ['Rate Limit Hit'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Link to error / remediation options'),
      v.metadata({ examples: ['https://developer.nexmo.com/api-errors/redact#rate-limit'] }),
    ),
  }),
  v.metadata({ ref: 'ErrorThrottled' }),
)

export type ErrorThrottled = v.InferOutput<typeof ErrorThrottledSchema>

export const ErrorUnauthorizedSchema = v.pipe(
  v.object({
    error_title: v.pipe(
      v.string(),
      v.description('Error title'),
      v.metadata({ examples: ['Unauthorized'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Machine readable error type'),
      v.metadata({ examples: ['UNAUTHORIZED'] }),
    ),
  }),
  v.metadata({ ref: 'ErrorUnauthorized' }),
)

export type ErrorUnauthorized = v.InferOutput<typeof ErrorUnauthorizedSchema>

export const ErrorUnprovisionedSchema = v.pipe(
  v.pipe(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description('Additional information about the error'),
        v.metadata({ examples: ['User=ABC123 is not provisioned to redact product=SMS'] }),
      ),
      instance: v.pipe(
        v.string(),
        v.description('Internal Trace ID'),
        v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Generic error message'),
        v.metadata({ examples: ['Authorisation error'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Link to error / remediation options'),
        v.metadata({ examples: ['https://developer.nexmo.com/api-errors#unprovisioned'] }),
      ),
    }),
    v.description('Unprovisioned'),
  ),
  v.metadata({ ref: 'ErrorUnprovisioned' }),
)

export type ErrorUnprovisioned = v.InferOutput<typeof ErrorUnprovisionedSchema>

export const ErrorUnsupportedProductSchema = v.pipe(
  v.pipe(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description('Additional information about the error'),
        v.metadata({ examples: ['No product corresponding to supplied string sms2!'] }),
      ),
      instance: v.pipe(
        v.string(),
        v.description('Internal Trace ID'),
        v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Generic error message'),
        v.metadata({ examples: ['Invalid Product'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Link to error / remediation options'),
        v.metadata({ examples: ['https://developer.nexmo.com/api-errors/redact#invalid-product'] }),
      ),
    }),
    v.description('Unsupported Product'),
  ),
  v.metadata({ ref: 'ErrorUnsupportedProduct' }),
)

export type ErrorUnsupportedProduct = v.InferOutput<typeof ErrorUnsupportedProductSchema>

export const RedactTransactionSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The transaction ID to redact'),
      v.metadata({ examples: ['209ab3c7536542b91e8b5aef032f6861'] }),
    ),
    product: v.pipe(
      v.picklist(['sms', 'voice', 'number-insight', 'verify', 'verify-sdk', 'messages']),
      v.description('Product name that the ID provided relates to'),
      v.metadata({ examples: ['sms'] }),
    ),
    type: v.pipe(
      v.optional(v.picklist(['inbound', 'outbound']), 'outbound'),
      v.description('Required if redacting SMS data'),
      v.metadata({ examples: ['outbound'] }),
    ),
  }),
  v.metadata({ ref: 'RedactTransaction' }),
)

export type RedactTransaction = v.InferOutput<typeof RedactTransactionSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
