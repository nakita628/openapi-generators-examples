import { t } from 'elysia'

export const InvalidFieldSchema = t.Object({
  message: t.String({ description: 'Description of the validation error.' }),
  name: t.String({ description: 'The field that has an invalid value.' }),
  value: t.String({ description: 'The invalid value.' }),
})

export const DefaultErrorResponseEntitySchema = t.Object(
  {
    detail: t.Optional(
      t.String({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    errorCode: t.Optional(t.String({ description: 'Unique business error code.' })),
    instance: t.Optional(
      t.String({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      }),
    ),
    invalidFields: t.Optional(
      t.Array(InvalidFieldSchema, {
        description: 'Array of fields with validation errors when applicable.',
      }),
    ),
    requestId: t.Optional(t.String({ description: 'The unique reference for the request.' })),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP status code.',
      }),
    ),
    title: t.Optional(
      t.String({ description: 'A short, human-readable summary of the problem type.' }),
    ),
    type: t.Optional(
      t.String({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
    description: 'Standardized error response following RFC-7807 format',
  },
)

export const DocumentContextSchema = t.Literal('paCbInvoice', {
  description:
    'The document context indicating the type of document being uploaded.\n Possible values: **paCbInvoice**.',
})

export const DocumentUploadRequestSchema = t.Object({
  context: DocumentContextSchema,
  file: t.File({ description: 'The PDF file to upload. Filename must be {pspReference}.pdf' }),
  merchantAccount: t.String({
    pattern: '^[a-zA-Z0-9_]*$',
    minLength: 1,
    maxLength: 255,
    example: 'YourMerchantAccount',
    description: 'The merchant account that the document belongs to.',
  }),
})

export const DocumentUploadResponseSchema = t.Object(
  {
    context: t.Optional(
      t.String({
        example: 'paCbInvoice',
        description: 'The document context indicating the type of document.',
      }),
    ),
    fileName: t.Optional(
      t.String({ example: 'QRMJC25GDZRKDM92.pdf', description: 'The name of the uploaded file.' }),
    ),
    merchantAccount: t.Optional(
      t.String({
        example: 'YourMerchantAccount',
        description: 'The merchant account that the document belongs to.',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        example: 'QRMJC25GDZRKDM92',
        description: 'The PSP reference extracted from the filename.',
      }),
    ),
  },
  { description: 'The uploaded document resource' },
)
