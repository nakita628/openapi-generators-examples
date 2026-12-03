import { Schema } from 'effect'

export const InvalidFieldSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Description of the validation error.' }),
  name: Schema.String.annotate({ description: 'The field that has an invalid value.' }),
  value: Schema.String.annotate({ description: 'The invalid value.' }),
}).annotate({ identifier: 'InvalidField' })

export type InvalidField = Schema.Schema.Type<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
  ),
  errorCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique business error code.' }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URI that identifies the specific occurrence of the problem if applicable.',
    }),
  ),
  invalidFields: Schema.optionalKey(
    Schema.Array(InvalidFieldSchema).annotate({
      description: 'Array of fields with validation errors when applicable.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique reference for the request.' }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP status code.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short, human-readable summary of the problem type.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
    }),
  ),
})
  .annotate({
    description: 'Standardized error response following RFC-7807 format',
    jsonSchemaExternalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  })
  .annotate({ identifier: 'DefaultErrorResponseEntity' })

export type DefaultErrorResponseEntity = Schema.Schema.Type<typeof DefaultErrorResponseEntitySchema>

export const DocumentContextSchema = Schema.Literal('paCbInvoice')
  .annotate({
    description:
      'The document context indicating the type of document being uploaded.\n Possible values: **paCbInvoice**.',
  })
  .annotate({ identifier: 'DocumentContext' })

export type DocumentContext = Schema.Schema.Type<typeof DocumentContextSchema>

export const DocumentUploadRequestSchema = Schema.Struct({
  context: DocumentContextSchema.annotate({
    description:
      'The document context indicating the type of document being uploaded.\n Possible values: **paCbInvoice**.',
  }),
  file: Schema.instanceOf(File).annotate({
    description: 'The PDF file to upload. Filename must be {pspReference}.pdf',
  }),
  merchantAccount: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9_]*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'The merchant account that the document belongs to.',
    jsonSchemaExamples: ['YourMerchantAccount'],
  }),
}).annotate({ identifier: 'DocumentUploadRequest' })

export type DocumentUploadRequest = Schema.Schema.Type<typeof DocumentUploadRequestSchema>

export const DocumentUploadResponseSchema = Schema.Struct({
  context: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The document context indicating the type of document.',
      jsonSchemaExamples: ['paCbInvoice'],
    }),
  ),
  fileName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the uploaded file.',
      jsonSchemaExamples: ['QRMJC25GDZRKDM92.pdf'],
    }),
  ),
  merchantAccount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The merchant account that the document belongs to.',
      jsonSchemaExamples: ['YourMerchantAccount'],
    }),
  ),
  pspReference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PSP reference extracted from the filename.',
      jsonSchemaExamples: ['QRMJC25GDZRKDM92'],
    }),
  ),
})
  .annotate({ description: 'The uploaded document resource' })
  .annotate({ identifier: 'DocumentUploadResponse' })

export type DocumentUploadResponse = Schema.Schema.Type<typeof DocumentUploadResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
