import { Schema } from 'effect'

export const CodeSchema = Schema.String.annotate({
  description: 'The standardized product code in UPC/EAN format.',
}).annotate({ identifier: 'code' })

export type Code = Schema.Schema.Type<typeof CodeSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The provided code.',
      jsonSchemaExamples: ['329576019311'],
    }),
  ),
  codeType: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'The type of code provided.',
      jsonSchemaExamples: [null],
    }),
  ),
  error: Schema.String.annotate({
    description: 'A human readable error message.',
    jsonSchemaExamples: ['The provided code is not in a recognized format.'],
  }),
}).annotate({ identifier: 'error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ApiKeyAuthSecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
