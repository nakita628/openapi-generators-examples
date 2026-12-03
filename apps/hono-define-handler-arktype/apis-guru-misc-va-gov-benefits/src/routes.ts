import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DocumentUploadAttributesSchema = type({
  'code?': type('string').describe(
    'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
  ),
  'detail?': type('string').describe(
    'Human readable error detail. Only present if status = "error"',
  ),
  guid: type('string.uuid').describe('The document upload identifier'),
  'location?': type('string.url').describe('Location to which to PUT document Payload'),
  status: type(
    "'pending' | 'uploaded' | 'received' | 'processing' | 'success' | 'vbms' | 'error'",
  ).describe('Document upload status.\n'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last time the submission was updated'),
  'uploaded_pdf?': type('unknown').describe('Only populated after submission starts processing'),
})

export type DocumentUploadAttributes = typeof DocumentUploadAttributesSchema.infer

export const DocumentUploadFailureSchema = type({
  'Code?': type('string').describe('Error code'),
  'Message?': type('string').describe('Error detail'),
}).describe('Document upload failed')

export type DocumentUploadFailure = typeof DocumentUploadFailureSchema.infer

export const DocumentUploadMetadataSchema = type({
  'businessLine?': type("'CMP' | 'PMC' | 'INS' | 'EDU' | 'VRE' | 'BVA' | 'FID' | 'OTH'").describe(
    'Optional parameter (can be missing or empty). The values are:<br><br>\nCMP - Compensation requests such as those related to disability, unemployment, and pandemic claims<br><br>\nPMC - Pension requests including survivor’s pension<br><br>\nINS - Insurance such as life insurance, disability insurance, and other health insurance<br><br>\nEDU - Education benefits, programs, and affiliations<br><br>\nVRE - Veteran Readiness & Employment such as employment questionnaires, employment discrimination, employment verification<br><br>\nBVA - Board of Veteran Appeals<br><br>\nFID - Fiduciary / financial appointee, including family member benefits<br><br>\nOTH - Other (this value if used, will be treated as CMP)<br>\n',
  ),
  'docType?': type('string').describe('VBA form number of the document'),
  fileNumber: type('string')
    .and(/^\d{8,9}$/)
    .describe(
      "The Veteran's file number is exactly 9 digits with no alpha characters, hyphens, spaces or punctuation. In most cases, this is the Veteran's SSN but may also be an 8 digit BIRL number. If no file number has been established or if it is unknown, the application should use the Veteran's SSN and the file number will be associated with the submission later in the process. Incorrect file numbers can cause delays.",
    ),
  source: type('string').describe('System, installation, or entity submitting the document'),
  veteranFirstName: type('string')
    .and(/^[a-zA-Z\-\/\s]{1,50}$/)
    .describe(
      'Veteran first name. Cannot be missing or empty or longer than 50 characters. Only upper/lower case letters, hyphens(-), spaces and forward-slash(/) allowed.',
    ),
  veteranLastName: type('string')
    .and(/^[a-zA-Z\-\/\s]{1,50}$/)
    .describe(
      'Veteran last name. Cannot be missing or empty or longer than 50 characters. Only upper/lower case letters, hyphens(-), spaces and forward-slash(/) allowed.',
    ),
  zipCode: type('string').describe(
    "Veteran zip code. Either five digits (XXXXX) or five digits then four digits separated by a hyphen (XXXXX-XXXX). Use '00000' for Veterans with non-US addresses.",
  ),
}).describe('Identifying properties about the document payload being submitted')

export type DocumentUploadMetadata = typeof DocumentUploadMetadataSchema.infer

export const DocumentUploadPathSchema = type({
  attributes: DocumentUploadAttributesSchema,
  id: type('string.uuid').describe('JSON API identifier'),
  type: type('string').describe('JSON API type specification'),
}).describe('Status record for a previously initiated document submission.')

export type DocumentUploadPath = typeof DocumentUploadPathSchema.infer

export const PdfDimensionAttributesSchema = type({
  height: type('number.integer').describe('The document height'),
  oversized_pdf: type('boolean').describe(
    'Indicates if this is an oversized PDF (greater than 21x21)',
  ),
  width: type('number.integer').describe('The document width'),
})

export type PdfDimensionAttributes = typeof PdfDimensionAttributesSchema.infer

export const PdfUploadAttributesSchema = type({
  content: type({
    'attachments?': type(
      type({
        'dimensions?': PdfDimensionAttributesSchema,
        'page_count?': type('number.integer').describe('The number of pages in this attachment'),
      }),
    ).array(),
    'dimensions?': PdfDimensionAttributesSchema,
    'page_count?': type('number.integer').describe(
      'The total number of pages solely in this PDF document',
    ),
  }),
  total_documents: type('number.integer').describe(
    'The total number of documents contained in this upload',
  ),
  total_pages: type('number.integer').describe(
    'The total number of pages contained in this upload',
  ),
  dimensions: 'unknown',
  attachments: 'unknown',
})

export type PdfUploadAttributes = typeof PdfUploadAttributesSchema.infer

export const DocumentUploadStatusAttributesSchema = type({
  'code?': type('string').describe(
    'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
  ),
  'detail?': type('string').describe(
    'Human readable error detail. Only present if status = "error"',
  ),
  guid: type('string.uuid').describe('The document upload identifier'),
  'message?': type('string').describe(
    'Human readable error description. Only present if status = "error"',
  ),
  status: type(
    "'pending' | 'uploaded' | 'received' | 'processing' | 'success' | 'vbms' | 'error'",
  ).describe('Document upload status.\n'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last time the submission was updated'),
  'uploaded_pdf?': PdfUploadAttributesSchema,
})

export type DocumentUploadStatusAttributes = typeof DocumentUploadStatusAttributesSchema.infer

export const DocumentUploadStatusSchema = type({
  attributes: DocumentUploadStatusAttributesSchema,
  id: type('string.uuid').describe('JSON API identifier'),
  type: type('string').describe('JSON API type specification'),
}).describe('Status record for a previously initiated document submission.')

export type DocumentUploadStatus = typeof DocumentUploadStatusSchema.infer

export const DocumentUploadStatusGuidListSchema = type({
  ids: type('string.uuid[]')
    .and(type('1 <= unknown[] <= 1000'))
    .describe('List of IDs for previous document upload submissions'),
})

export type DocumentUploadStatusGuidList = typeof DocumentUploadStatusGuidListSchema.infer

export const DocumentUploadStatusReportSchema = type(DocumentUploadStatusSchema).array()

export type DocumentUploadStatusReport = typeof DocumentUploadStatusReportSchema.infer

export const DocumentUploadSubmissionAttributesSchema = type(type({ location: 'unknown' })).and(
  DocumentUploadStatusAttributesSchema,
)

export type DocumentUploadSubmissionAttributes =
  typeof DocumentUploadSubmissionAttributesSchema.infer

export const DocumentUploadSubmissionSchema = type({
  attributes: DocumentUploadSubmissionAttributesSchema,
  id: type('string.uuid').describe('JSON API Identifier'),
  type: type('string').describe('JSON API type specification'),
}).describe(
  'Record of requested document submission. Includes the location to which the document payload is to be uploaded',
)

export type DocumentUploadSubmission = typeof DocumentUploadSubmissionSchema.infer

export const DocumentValidationErrorModelSchema = type({
  detail: type('string').describe(
    'Error detail\n\nPossible values:\n* Document was not provided\n* Document is not a PDF\n* Document exceeds the file size limit of 100 MB\n* Document exceeds the page size limit of 21 in. x 21 in.\n* Document is locked with a user password\n* Document is not a valid PDF\n',
  ),
  status: type('string').describe('HTTP error code'),
  title: type('string').describe('Error title'),
}).describe('Error returned from the document validation endpoint.')

export type DocumentValidationErrorModel = typeof DocumentValidationErrorModelSchema.infer

export const ErrorModelSchema = type({
  detail: type('string').describe('A more detailed message about why an error occurred'),
  status: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Standard HTTP Status returned with Error',
  ),
}).describe('Errors with some details for the given request')

export type ErrorModel = typeof ErrorModelSchema.infer

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const putPathHandler = defineHandler({
  header: { '~standard': type({ 'content-md5?': 'string' })['~standard'] },
})

export const postUploadsHandler = defineHandler({
  response: { '~standard': type({ data: DocumentUploadPathSchema })['~standard'] },
})

export const postUploadsReportHandler = defineHandler({
  json: { '~standard': DocumentUploadStatusGuidListSchema['~standard'] },
  response: { '~standard': type({ data: DocumentUploadStatusReportSchema })['~standard'] },
})

export const postUploadsValidateDocumentHandler = defineHandler({
  response: {
    '~standard': type({
      'data?': type({
        'attributes?': type({ 'status?': 'string' }),
        'type?': type('string').describe('schema type'),
      }),
    })['~standard'],
  },
})

export const getUploadsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': type({ data: DocumentUploadStatusSchema })['~standard'] },
})

export const getUploadsIdDownloadHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})
