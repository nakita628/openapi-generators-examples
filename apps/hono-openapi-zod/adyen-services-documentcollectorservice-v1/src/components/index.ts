import * as z from 'zod'

export const InvalidFieldSchema = z
  .object({
    message: z.string().meta({ description: 'Description of the validation error.' }),
    name: z.string().meta({ description: 'The field that has an invalid value.' }),
    value: z.string().meta({ description: 'The invalid value.' }),
  })
  .meta({ ref: 'InvalidField' })

export type InvalidField = z.infer<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      })
      .exactOptional(),
    errorCode: z.string().meta({ description: 'Unique business error code.' }).exactOptional(),
    instance: z
      .string()
      .meta({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      })
      .exactOptional(),
    invalidFields: z
      .array(InvalidFieldSchema)
      .meta({ description: 'Array of fields with validation errors when applicable.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The unique reference for the request.' })
      .exactOptional(),
    status: z.int32().meta({ description: 'The HTTP status code.' }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'A short, human-readable summary of the problem type.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Standardized error response following RFC-7807 format',
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  })
  .meta({ ref: 'DefaultErrorResponseEntity' })

export type DefaultErrorResponseEntity = z.infer<typeof DefaultErrorResponseEntitySchema>

export const DocumentContextSchema = z
  .literal('paCbInvoice')
  .meta({
    description:
      'The document context indicating the type of document being uploaded.\n Possible values: **paCbInvoice**.',
  })
  .meta({ ref: 'DocumentContext' })

export type DocumentContext = z.infer<typeof DocumentContextSchema>

export const DocumentUploadRequestSchema = z
  .object({
    context: DocumentContextSchema.meta({
      description:
        'The document context indicating the type of document being uploaded.\n Possible values: **paCbInvoice**.',
    }),
    file: z
      .file()
      .meta({ description: 'The PDF file to upload. Filename must be {pspReference}.pdf' }),
    merchantAccount: z
      .string()
      .regex(/^[a-zA-Z0-9_]*$/)
      .min(1)
      .max(255)
      .meta({
        description: 'The merchant account that the document belongs to.',
        examples: ['YourMerchantAccount'],
      }),
  })
  .meta({ ref: 'DocumentUploadRequest' })

export type DocumentUploadRequest = z.infer<typeof DocumentUploadRequestSchema>

export const DocumentUploadResponseSchema = z
  .object({
    context: z
      .string()
      .meta({
        description: 'The document context indicating the type of document.',
        examples: ['paCbInvoice'],
      })
      .exactOptional(),
    fileName: z
      .string()
      .meta({ description: 'The name of the uploaded file.', examples: ['QRMJC25GDZRKDM92.pdf'] })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({
        description: 'The merchant account that the document belongs to.',
        examples: ['YourMerchantAccount'],
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The PSP reference extracted from the filename.',
        examples: ['QRMJC25GDZRKDM92'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The uploaded document resource' })
  .meta({ ref: 'DocumentUploadResponse' })

export type DocumentUploadResponse = z.infer<typeof DocumentUploadResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
