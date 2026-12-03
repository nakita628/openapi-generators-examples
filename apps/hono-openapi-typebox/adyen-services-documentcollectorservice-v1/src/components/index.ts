import { Type, type Static } from 'typebox'

export const InvalidFieldSchema = Type.Object(
  {
    message: Type.String({ description: 'Description of the validation error.' }),
    name: Type.String({ description: 'The field that has an invalid value.' }),
    value: Type.String({ description: 'The invalid value.' }),
  },
  { ref: 'InvalidField' },
)

export type InvalidField = Static<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    errorCode: Type.Optional(Type.String({ description: 'Unique business error code.' })),
    instance: Type.Optional(
      Type.String({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      }),
    ),
    invalidFields: Type.Optional(
      Type.Array(InvalidFieldSchema, {
        description: 'Array of fields with validation errors when applicable.',
      }),
    ),
    requestId: Type.Optional(Type.String({ description: 'The unique reference for the request.' })),
    status: Type.Optional(Type.Integer({ description: 'The HTTP status code.' })),
    title: Type.Optional(
      Type.String({ description: 'A short, human-readable summary of the problem type.' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      }),
    ),
  },
  {
    ref: 'DefaultErrorResponseEntity',
    description: 'Standardized error response following RFC-7807 format',
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  },
)

export type DefaultErrorResponseEntity = Static<typeof DefaultErrorResponseEntitySchema>

export const DocumentContextSchema = Type.Literal('paCbInvoice', {
  ref: 'DocumentContext',
  description:
    'The document context indicating the type of document being uploaded.\n Possible values: **paCbInvoice**.',
})

export type DocumentContext = Static<typeof DocumentContextSchema>

export const DocumentUploadRequestSchema = Type.Object(
  {
    context: DocumentContextSchema,
    file: Type.String({
      description: 'The PDF file to upload. Filename must be {pspReference}.pdf',
    }),
    merchantAccount: Type.String({
      pattern: '^[a-zA-Z0-9_]*$',
      minLength: 1,
      maxLength: 255,
      description: 'The merchant account that the document belongs to.',
      examples: ['YourMerchantAccount'],
    }),
  },
  { ref: 'DocumentUploadRequest' },
)

export type DocumentUploadRequest = Static<typeof DocumentUploadRequestSchema>

export const DocumentUploadResponseSchema = Type.Object(
  {
    context: Type.Optional(
      Type.String({
        description: 'The document context indicating the type of document.',
        examples: ['paCbInvoice'],
      }),
    ),
    fileName: Type.Optional(
      Type.String({
        description: 'The name of the uploaded file.',
        examples: ['QRMJC25GDZRKDM92.pdf'],
      }),
    ),
    merchantAccount: Type.Optional(
      Type.String({
        description: 'The merchant account that the document belongs to.',
        examples: ['YourMerchantAccount'],
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The PSP reference extracted from the filename.',
        examples: ['QRMJC25GDZRKDM92'],
      }),
    ),
  },
  { ref: 'DocumentUploadResponse', description: 'The uploaded document resource' },
)

export type DocumentUploadResponse = Static<typeof DocumentUploadResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
