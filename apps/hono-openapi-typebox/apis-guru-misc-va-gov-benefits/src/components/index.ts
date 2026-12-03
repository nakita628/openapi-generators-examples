import { Type, type Static } from 'typebox'

export const DocumentUploadAttributesSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description:
          'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
      }),
    ),
    detail: Type.Optional(
      Type.String({ description: 'Human readable error detail. Only present if status = "error"' }),
    ),
    guid: Type.String({
      format: 'uuid',
      description: 'The document upload identifier',
      examples: ['6d8433c1-cd55-4c24-affd-f592287a7572'],
    }),
    location: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Location to which to PUT document Payload',
        examples: ['https://sandbox-api.va.gov/services_user_content/vba_documents/{idpath}'],
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('uploaded'),
        Type.Literal('received'),
        Type.Literal('processing'),
        Type.Literal('success'),
        Type.Literal('vbms'),
        Type.Literal('error'),
      ],
      { description: 'Document upload status.\n', examples: ['pending'] },
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The last time the submission was updated',
        examples: ['2018-07-30T17:31:15.958Z'],
      }),
    ),
    uploaded_pdf: Type.Optional(
      Type.Any({
        description: 'Only populated after submission starts processing',
        examples: ['null'],
      }),
    ),
  },
  { ref: 'DocumentUploadAttributes' },
)

export type DocumentUploadAttributes = Static<typeof DocumentUploadAttributesSchema>

export const DocumentUploadFailureSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.String({ description: 'Error code', examples: ['SignatureDoesNotMatch'] }),
    ),
    Message: Type.Optional(
      Type.String({
        description: 'Error detail',
        examples: [
          'The request signature we calculated does not match the signature you provided. Check your key and signing method.',
        ],
      }),
    ),
  },
  { ref: 'DocumentUploadFailure', description: 'Document upload failed' },
)

export type DocumentUploadFailure = Static<typeof DocumentUploadFailureSchema>

export const DocumentUploadMetadataSchema = Type.Object(
  {
    businessLine: Type.Optional(
      Type.Union(
        [
          Type.Literal('CMP'),
          Type.Literal('PMC'),
          Type.Literal('INS'),
          Type.Literal('EDU'),
          Type.Literal('VRE'),
          Type.Literal('BVA'),
          Type.Literal('FID'),
          Type.Literal('OTH'),
        ],
        {
          description:
            'Optional parameter (can be missing or empty). The values are:<br><br>\nCMP - Compensation requests such as those related to disability, unemployment, and pandemic claims<br><br>\nPMC - Pension requests including survivor’s pension<br><br>\nINS - Insurance such as life insurance, disability insurance, and other health insurance<br><br>\nEDU - Education benefits, programs, and affiliations<br><br>\nVRE - Veteran Readiness & Employment such as employment questionnaires, employment discrimination, employment verification<br><br>\nBVA - Board of Veteran Appeals<br><br>\nFID - Fiduciary / financial appointee, including family member benefits<br><br>\nOTH - Other (this value if used, will be treated as CMP)<br>\n',
          examples: ['CMP'],
        },
      ),
    ),
    docType: Type.Optional(
      Type.String({ description: 'VBA form number of the document', examples: ['21-22'] }),
    ),
    fileNumber: Type.String({
      pattern: '^\\d{8,9}$',
      description:
        "The Veteran's file number is exactly 9 digits with no alpha characters, hyphens, spaces or punctuation. In most cases, this is the Veteran's SSN but may also be an 8 digit BIRL number. If no file number has been established or if it is unknown, the application should use the Veteran's SSN and the file number will be associated with the submission later in the process. Incorrect file numbers can cause delays.",
      examples: ['999887777'],
    }),
    source: Type.String({
      description: 'System, installation, or entity submitting the document',
      examples: ['MyVSO'],
    }),
    veteranFirstName: Type.String({
      pattern: '^[a-zA-Z\\-\\/\\s]{1,50}$',
      description:
        'Veteran first name. Cannot be missing or empty or longer than 50 characters. Only upper/lower case letters, hyphens(-), spaces and forward-slash(/) allowed.',
      examples: ['Jane'],
    }),
    veteranLastName: Type.String({
      pattern: '^[a-zA-Z\\-\\/\\s]{1,50}$',
      description:
        'Veteran last name. Cannot be missing or empty or longer than 50 characters. Only upper/lower case letters, hyphens(-), spaces and forward-slash(/) allowed.',
      examples: ['Doe-Smith'],
    }),
    zipCode: Type.String({
      description:
        "Veteran zip code. Either five digits (XXXXX) or five digits then four digits separated by a hyphen (XXXXX-XXXX). Use '00000' for Veterans with non-US addresses.",
      examples: ['20571'],
    }),
  },
  {
    ref: 'DocumentUploadMetadata',
    description: 'Identifying properties about the document payload being submitted',
  },
)

export type DocumentUploadMetadata = Static<typeof DocumentUploadMetadataSchema>

export const DocumentUploadPathSchema = Type.Object(
  {
    attributes: DocumentUploadAttributesSchema,
    id: Type.String({
      format: 'uuid',
      description: 'JSON API identifier',
      examples: ['6d8433c1-cd55-4c24-affd-f592287a7572'],
    }),
    type: Type.String({
      description: 'JSON API type specification',
      examples: ['document_upload'],
    }),
  },
  {
    ref: 'DocumentUploadPath',
    description: 'Status record for a previously initiated document submission.',
  },
)

export type DocumentUploadPath = Static<typeof DocumentUploadPathSchema>

export const PdfDimensionAttributesSchema = Type.Object(
  {
    height: Type.Integer({ description: 'The document height', examples: ['11.0'] }),
    oversized_pdf: Type.Boolean({
      description: 'Indicates if this is an oversized PDF (greater than 21x21)',
      examples: ['false'],
    }),
    width: Type.Integer({ description: 'The document width', examples: ['8.5'] }),
  },
  { ref: 'PdfDimensionAttributes' },
)

export type PdfDimensionAttributes = Static<typeof PdfDimensionAttributesSchema>

export const PdfUploadAttributesSchema = Type.Object(
  {
    content: Type.Object({
      attachments: Type.Optional(
        Type.Array(
          Type.Object({
            dimensions: Type.Optional(PdfDimensionAttributesSchema),
            page_count: Type.Optional(
              Type.Integer({
                description: 'The number of pages in this attachment',
                examples: ['2'],
              }),
            ),
          }),
        ),
      ),
      dimensions: Type.Optional(PdfDimensionAttributesSchema),
      page_count: Type.Optional(
        Type.Integer({
          description: 'The total number of pages solely in this PDF document',
          examples: ['1'],
        }),
      ),
    }),
    total_documents: Type.Integer({
      description: 'The total number of documents contained in this upload',
      examples: ['2'],
    }),
    total_pages: Type.Integer({
      description: 'The total number of pages contained in this upload',
      examples: ['3'],
    }),
    dimensions: Type.Unknown(),
    attachments: Type.Unknown(),
  },
  { ref: 'PdfUploadAttributes' },
)

export type PdfUploadAttributes = Static<typeof PdfUploadAttributesSchema>

export const DocumentUploadStatusAttributesSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description:
          'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
      }),
    ),
    detail: Type.Optional(
      Type.String({ description: 'Human readable error detail. Only present if status = "error"' }),
    ),
    guid: Type.String({
      format: 'uuid',
      description: 'The document upload identifier',
      examples: ['6d8433c1-cd55-4c24-affd-f592287a7572'],
    }),
    message: Type.Optional(
      Type.String({
        description: 'Human readable error description. Only present if status = "error"',
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('uploaded'),
        Type.Literal('received'),
        Type.Literal('processing'),
        Type.Literal('success'),
        Type.Literal('vbms'),
        Type.Literal('error'),
      ],
      { description: 'Document upload status.\n', examples: ['received'] },
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The last time the submission was updated',
        examples: ['2018-07-30T17:31:15.958Z'],
      }),
    ),
    uploaded_pdf: Type.Optional(PdfUploadAttributesSchema),
  },
  { ref: 'DocumentUploadStatusAttributes' },
)

export type DocumentUploadStatusAttributes = Static<typeof DocumentUploadStatusAttributesSchema>

export const DocumentUploadStatusSchema = Type.Object(
  {
    attributes: DocumentUploadStatusAttributesSchema,
    id: Type.String({
      format: 'uuid',
      description: 'JSON API identifier',
      examples: ['6d8433c1-cd55-4c24-affd-f592287a7572'],
    }),
    type: Type.String({
      description: 'JSON API type specification',
      examples: ['document_upload'],
    }),
  },
  {
    ref: 'DocumentUploadStatus',
    description: 'Status record for a previously initiated document submission.',
  },
)

export type DocumentUploadStatus = Static<typeof DocumentUploadStatusSchema>

export const DocumentUploadStatusGuidListSchema = Type.Object(
  {
    ids: Type.Array(
      Type.String({ format: 'uuid', examples: ['6d8433c1-cd55-4c24-affd-f592287a7572'] }),
      {
        minItems: 1,
        maxItems: 1000,
        description: 'List of IDs for previous document upload submissions',
      },
    ),
  },
  { ref: 'DocumentUploadStatusGuidList' },
)

export type DocumentUploadStatusGuidList = Static<typeof DocumentUploadStatusGuidListSchema>

export const DocumentUploadStatusReportSchema = Type.Array(DocumentUploadStatusSchema, {
  ref: 'DocumentUploadStatusReport',
})

export type DocumentUploadStatusReport = Static<typeof DocumentUploadStatusReportSchema>

export const DocumentUploadSubmissionAttributesSchema = Type.Intersect(
  [Type.Object({}, { required: ['location'] }), DocumentUploadStatusAttributesSchema],
  { ref: 'DocumentUploadSubmissionAttributes' },
)

export type DocumentUploadSubmissionAttributes = Static<
  typeof DocumentUploadSubmissionAttributesSchema
>

export const DocumentUploadSubmissionSchema = Type.Object(
  {
    attributes: DocumentUploadSubmissionAttributesSchema,
    id: Type.String({
      format: 'uuid',
      description: 'JSON API Identifier',
      examples: ['6d8433c1-cd55-4c24-affd-f592287a7572'],
    }),
    type: Type.String({
      description: 'JSON API type specification',
      examples: ['document_upload'],
    }),
  },
  {
    ref: 'DocumentUploadSubmission',
    description:
      'Record of requested document submission. Includes the location to which the document payload is to be uploaded',
  },
)

export type DocumentUploadSubmission = Static<typeof DocumentUploadSubmissionSchema>

export const DocumentValidationErrorModelSchema = Type.Object(
  {
    detail: Type.String({
      description:
        'Error detail\n\nPossible values:\n* Document was not provided\n* Document is not a PDF\n* Document exceeds the file size limit of 100 MB\n* Document exceeds the page size limit of 21 in. x 21 in.\n* Document is locked with a user password\n* Document is not a valid PDF\n',
      examples: ['Document is locked with a user password'],
    }),
    status: Type.String({ description: 'HTTP error code', examples: ['422'] }),
    title: Type.String({ description: 'Error title', examples: ['Document failed validation'] }),
  },
  {
    ref: 'DocumentValidationErrorModel',
    description: 'Error returned from the document validation endpoint.',
  },
)

export type DocumentValidationErrorModel = Static<typeof DocumentValidationErrorModelSchema>

export const ErrorModelSchema = Type.Object(
  {
    detail: Type.String({
      description: 'A more detailed message about why an error occurred',
      examples: [
        'DOC104 - Upload rejected by upstream system. Processing failed and upload must be resubmitted',
      ],
    }),
    status: Type.Integer({
      description: 'Standard HTTP Status returned with Error',
      examples: ['422'],
    }),
  },
  { ref: 'ErrorModel', description: 'Errors with some details for the given request' },
)

export type ErrorModel = Static<typeof ErrorModelSchema>

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }
