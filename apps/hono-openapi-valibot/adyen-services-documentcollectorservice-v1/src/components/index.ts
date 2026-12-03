import * as v from 'valibot'

export const InvalidFieldSchema = v.pipe(
  v.object({
    message: v.pipe(v.string(), v.description('Description of the validation error.')),
    name: v.pipe(v.string(), v.description('The field that has an invalid value.')),
    value: v.pipe(v.string(), v.description('The invalid value.')),
  }),
  v.metadata({ ref: 'InvalidField' }),
)

export type InvalidField = v.InferOutput<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detail: v.pipe(
          v.string(),
          v.description('A human-readable explanation specific to this occurrence of the problem.'),
        ),
        errorCode: v.pipe(v.string(), v.description('Unique business error code.')),
        instance: v.pipe(
          v.string(),
          v.description(
            'A URI that identifies the specific occurrence of the problem if applicable.',
          ),
        ),
        invalidFields: v.pipe(
          v.array(InvalidFieldSchema),
          v.description('Array of fields with validation errors when applicable.'),
        ),
        requestId: v.pipe(v.string(), v.description('The unique reference for the request.')),
        status: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The HTTP status code.'),
        ),
        title: v.pipe(
          v.string(),
          v.description('A short, human-readable summary of the problem type.'),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
          ),
        ),
      }),
    ),
    v.description('Standardized error response following RFC-7807 format'),
    v.metadata({ externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' } }),
  ),
  v.metadata({ ref: 'DefaultErrorResponseEntity' }),
)

export type DefaultErrorResponseEntity = v.InferOutput<typeof DefaultErrorResponseEntitySchema>

export const DocumentContextSchema = v.pipe(
  v.pipe(
    v.literal('paCbInvoice'),
    v.description(
      'The document context indicating the type of document being uploaded.\n Possible values: **paCbInvoice**.',
    ),
  ),
  v.metadata({ ref: 'DocumentContext' }),
)

export type DocumentContext = v.InferOutput<typeof DocumentContextSchema>

export const DocumentUploadRequestSchema = v.pipe(
  v.object({
    context: v.pipe(
      DocumentContextSchema,
      v.description(
        'The document context indicating the type of document being uploaded.\n Possible values: **paCbInvoice**.',
      ),
    ),
    file: v.pipe(
      v.file(),
      v.description('The PDF file to upload. Filename must be {pspReference}.pdf'),
    ),
    merchantAccount: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_]*$/), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The merchant account that the document belongs to.'),
      v.metadata({ examples: ['YourMerchantAccount'] }),
    ),
  }),
  v.metadata({ ref: 'DocumentUploadRequest' }),
)

export type DocumentUploadRequest = v.InferOutput<typeof DocumentUploadRequestSchema>

export const DocumentUploadResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        context: v.pipe(
          v.string(),
          v.description('The document context indicating the type of document.'),
          v.metadata({ examples: ['paCbInvoice'] }),
        ),
        fileName: v.pipe(
          v.string(),
          v.description('The name of the uploaded file.'),
          v.metadata({ examples: ['QRMJC25GDZRKDM92.pdf'] }),
        ),
        merchantAccount: v.pipe(
          v.string(),
          v.description('The merchant account that the document belongs to.'),
          v.metadata({ examples: ['YourMerchantAccount'] }),
        ),
        pspReference: v.pipe(
          v.string(),
          v.description('The PSP reference extracted from the filename.'),
          v.metadata({ examples: ['QRMJC25GDZRKDM92'] }),
        ),
      }),
    ),
    v.description('The uploaded document resource'),
  ),
  v.metadata({ ref: 'DocumentUploadResponse' }),
)

export type DocumentUploadResponse = v.InferOutput<typeof DocumentUploadResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
