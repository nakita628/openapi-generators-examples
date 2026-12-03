import { t } from 'elysia'

export const DocumentUploadAttributesSchema = t.Object({
  code: t.Optional(
    t.String({
      description:
        'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
    }),
  ),
  detail: t.Optional(
    t.String({ description: 'Human readable error detail. Only present if status = "error"' }),
  ),
  guid: t.String({
    format: 'uuid',
    example: '6d8433c1-cd55-4c24-affd-f592287a7572',
    description: 'The document upload identifier',
  }),
  location: t.Optional(
    t.String({
      format: 'uri',
      example: 'https://sandbox-api.va.gov/services_user_content/vba_documents/{idpath}',
      description: 'Location to which to PUT document Payload',
    }),
  ),
  status: t.UnionEnum(
    ['pending', 'uploaded', 'received', 'processing', 'success', 'vbms', 'error'],
    { example: 'pending', description: 'Document upload status.\n', default: undefined },
  ),
  updated_at: t.Optional(
    t.Date({
      example: '2018-07-30T17:31:15.958Z',
      description: 'The last time the submission was updated',
    }),
  ),
  uploaded_pdf: t.Optional(t.Unknown()),
})

export const DocumentUploadFailureSchema = t.Object(
  {
    Code: t.Optional(t.String({ example: 'SignatureDoesNotMatch', description: 'Error code' })),
    Message: t.Optional(
      t.String({
        example:
          'The request signature we calculated does not match the signature you provided. Check your key and signing method.',
        description: 'Error detail',
      }),
    ),
  },
  { description: 'Document upload failed' },
)

export const DocumentUploadMetadataSchema = t.Object(
  {
    businessLine: t.Optional(
      t.UnionEnum(['CMP', 'PMC', 'INS', 'EDU', 'VRE', 'BVA', 'FID', 'OTH'], {
        example: 'CMP',
        description:
          'Optional parameter (can be missing or empty). The values are:<br><br>\nCMP - Compensation requests such as those related to disability, unemployment, and pandemic claims<br><br>\nPMC - Pension requests including survivor’s pension<br><br>\nINS - Insurance such as life insurance, disability insurance, and other health insurance<br><br>\nEDU - Education benefits, programs, and affiliations<br><br>\nVRE - Veteran Readiness & Employment such as employment questionnaires, employment discrimination, employment verification<br><br>\nBVA - Board of Veteran Appeals<br><br>\nFID - Fiduciary / financial appointee, including family member benefits<br><br>\nOTH - Other (this value if used, will be treated as CMP)<br>\n',
        default: undefined,
      }),
    ),
    docType: t.Optional(
      t.String({ example: '21-22', description: 'VBA form number of the document' }),
    ),
    fileNumber: t.String({
      pattern: '^\\d{8,9}$',
      example: '999887777',
      description:
        "The Veteran's file number is exactly 9 digits with no alpha characters, hyphens, spaces or punctuation. In most cases, this is the Veteran's SSN but may also be an 8 digit BIRL number. If no file number has been established or if it is unknown, the application should use the Veteran's SSN and the file number will be associated with the submission later in the process. Incorrect file numbers can cause delays.",
    }),
    source: t.String({
      example: 'MyVSO',
      description: 'System, installation, or entity submitting the document',
    }),
    veteranFirstName: t.String({
      pattern: '^[a-zA-Z\\-\\/\\s]{1,50}$',
      example: 'Jane',
      description:
        'Veteran first name. Cannot be missing or empty or longer than 50 characters. Only upper/lower case letters, hyphens(-), spaces and forward-slash(/) allowed.',
    }),
    veteranLastName: t.String({
      pattern: '^[a-zA-Z\\-\\/\\s]{1,50}$',
      example: 'Doe-Smith',
      description:
        'Veteran last name. Cannot be missing or empty or longer than 50 characters. Only upper/lower case letters, hyphens(-), spaces and forward-slash(/) allowed.',
    }),
    zipCode: t.String({
      example: '20571',
      description:
        "Veteran zip code. Either five digits (XXXXX) or five digits then four digits separated by a hyphen (XXXXX-XXXX). Use '00000' for Veterans with non-US addresses.",
    }),
  },
  { description: 'Identifying properties about the document payload being submitted' },
)

export const DocumentUploadPathSchema = t.Object(
  {
    attributes: DocumentUploadAttributesSchema,
    id: t.String({
      format: 'uuid',
      example: '6d8433c1-cd55-4c24-affd-f592287a7572',
      description: 'JSON API identifier',
    }),
    type: t.String({ example: 'document_upload', description: 'JSON API type specification' }),
  },
  { description: 'Status record for a previously initiated document submission.' },
)

export const PdfDimensionAttributesSchema = t.Object({
  height: t.Integer({
    maximum: 9007199254740991,
    example: '11.0',
    description: 'The document height',
  }),
  oversized_pdf: t.Boolean({
    example: 'false',
    description: 'Indicates if this is an oversized PDF (greater than 21x21)',
  }),
  width: t.Integer({
    maximum: 9007199254740991,
    example: '8.5',
    description: 'The document width',
  }),
})

export const PdfUploadAttributesSchema = t.Object({
  content: t.Object({
    attachments: t.Optional(
      t.Array(
        t.Object({
          dimensions: t.Optional(PdfDimensionAttributesSchema),
          page_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: '2',
              description: 'The number of pages in this attachment',
            }),
          ),
        }),
      ),
    ),
    dimensions: t.Optional(PdfDimensionAttributesSchema),
    page_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: '1',
        description: 'The total number of pages solely in this PDF document',
      }),
    ),
  }),
  total_documents: t.Integer({
    maximum: 9007199254740991,
    example: '2',
    description: 'The total number of documents contained in this upload',
  }),
  total_pages: t.Integer({
    maximum: 9007199254740991,
    example: '3',
    description: 'The total number of pages contained in this upload',
  }),
})

export const DocumentUploadStatusAttributesSchema = t.Object({
  code: t.Optional(
    t.String({
      description:
        'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
    }),
  ),
  detail: t.Optional(
    t.String({ description: 'Human readable error detail. Only present if status = "error"' }),
  ),
  guid: t.String({
    format: 'uuid',
    example: '6d8433c1-cd55-4c24-affd-f592287a7572',
    description: 'The document upload identifier',
  }),
  message: t.Optional(
    t.String({ description: 'Human readable error description. Only present if status = "error"' }),
  ),
  status: t.UnionEnum(
    ['pending', 'uploaded', 'received', 'processing', 'success', 'vbms', 'error'],
    { example: 'received', description: 'Document upload status.\n', default: undefined },
  ),
  updated_at: t.Optional(
    t.Date({
      example: '2018-07-30T17:31:15.958Z',
      description: 'The last time the submission was updated',
    }),
  ),
  uploaded_pdf: t.Optional(PdfUploadAttributesSchema),
})

export const DocumentUploadStatusSchema = t.Object(
  {
    attributes: DocumentUploadStatusAttributesSchema,
    id: t.String({
      format: 'uuid',
      example: '6d8433c1-cd55-4c24-affd-f592287a7572',
      description: 'JSON API identifier',
    }),
    type: t.String({ example: 'document_upload', description: 'JSON API type specification' }),
  },
  { description: 'Status record for a previously initiated document submission.' },
)

export const DocumentUploadStatusGuidListSchema = t.Object({
  ids: t.Array(t.String({ format: 'uuid', example: '6d8433c1-cd55-4c24-affd-f592287a7572' }), {
    minItems: 1,
    maxItems: 1000,
    description: 'List of IDs for previous document upload submissions',
  }),
})

export const DocumentUploadStatusReportSchema = t.Array(DocumentUploadStatusSchema)

export const DocumentUploadSubmissionAttributesSchema = t.Intersect([
  t.Object({}),
  DocumentUploadStatusAttributesSchema,
])

export const DocumentUploadSubmissionSchema = t.Object(
  {
    attributes: DocumentUploadSubmissionAttributesSchema,
    id: t.String({
      format: 'uuid',
      example: '6d8433c1-cd55-4c24-affd-f592287a7572',
      description: 'JSON API Identifier',
    }),
    type: t.String({ example: 'document_upload', description: 'JSON API type specification' }),
  },
  {
    description:
      'Record of requested document submission. Includes the location to which the document payload is to be uploaded',
  },
)

export const DocumentValidationErrorModelSchema = t.Object(
  {
    detail: t.String({
      example: 'Document is locked with a user password',
      description:
        'Error detail\n\nPossible values:\n* Document was not provided\n* Document is not a PDF\n* Document exceeds the file size limit of 100 MB\n* Document exceeds the page size limit of 21 in. x 21 in.\n* Document is locked with a user password\n* Document is not a valid PDF\n',
    }),
    status: t.String({ example: '422', description: 'HTTP error code' }),
    title: t.String({ example: 'Document failed validation', description: 'Error title' }),
  },
  { description: 'Error returned from the document validation endpoint.' },
)

export const ErrorModelSchema = t.Object(
  {
    detail: t.String({
      example:
        'DOC104 - Upload rejected by upstream system. Processing failed and upload must be resubmitted',
      description: 'A more detailed message about why an error occurred',
    }),
    status: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: '422',
      description: 'Standard HTTP Status returned with Error',
    }),
  },
  { description: 'Errors with some details for the given request' },
)
