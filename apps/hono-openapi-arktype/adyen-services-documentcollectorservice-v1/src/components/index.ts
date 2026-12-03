import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const InvalidFieldSchema = type({
  message: type('string').describe('Description of the validation error.'),
  name: type('string').describe('The field that has an invalid value.'),
  value: type('string').describe('The invalid value.'),
}).configure({ ref: 'InvalidField' })

export type InvalidField = typeof InvalidFieldSchema.infer

export const DefaultErrorResponseEntitySchema = type({
  'detail?': type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  'errorCode?': type('string').describe('Unique business error code.'),
  'instance?': type('string').describe(
    'A URI that identifies the specific occurrence of the problem if applicable.',
  ),
  'invalidFields?': type(InvalidFieldSchema)
    .array()
    .describe('Array of fields with validation errors when applicable.'),
  'requestId?': type('string').describe('The unique reference for the request.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  'title?': type('string').describe('A short, human-readable summary of the problem type.'),
  'type?': type('string').describe(
    'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
  ),
})
  .describe('Standardized error response following RFC-7807 format')
  .configure({ ref: 'DefaultErrorResponseEntity' })

export type DefaultErrorResponseEntity = typeof DefaultErrorResponseEntitySchema.infer

export const DocumentContextSchema = type("'paCbInvoice'")
  .describe(
    'The document context indicating the type of document being uploaded.\n Possible values: **paCbInvoice**.',
  )
  .configure({ ref: 'DocumentContext' })

export type DocumentContext = typeof DocumentContextSchema.infer

export const DocumentUploadRequestSchema = type({
  context: DocumentContextSchema.describe(
    'The document context indicating the type of document being uploaded.\n Possible values: **paCbInvoice**.',
  ),
  file: type('File').describe('The PDF file to upload. Filename must be {pspReference}.pdf'),
  merchantAccount: type('string')
    .and(/^[a-zA-Z0-9_]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The merchant account that the document belongs to.'),
}).configure({ ref: 'DocumentUploadRequest' })

export type DocumentUploadRequest = typeof DocumentUploadRequestSchema.infer

export const DocumentUploadResponseSchema = type({
  'context?': type('string').describe('The document context indicating the type of document.'),
  'fileName?': type('string').describe('The name of the uploaded file.'),
  'merchantAccount?': type('string').describe('The merchant account that the document belongs to.'),
  'pspReference?': type('string').describe('The PSP reference extracted from the filename.'),
})
  .describe('The uploaded document resource')
  .configure({ ref: 'DocumentUploadResponse' })

export type DocumentUploadResponse = typeof DocumentUploadResponseSchema.infer

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
