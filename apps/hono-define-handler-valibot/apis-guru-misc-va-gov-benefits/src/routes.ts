import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DocumentUploadAttributesSchema = v.object({
  code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
      ),
    ),
  ),
  detail: v.optional(
    v.pipe(
      v.string(),
      v.description('Human readable error detail. Only present if status = "error"'),
    ),
  ),
  guid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The document upload identifier'),
    v.metadata({ examples: ['6d8433c1-cd55-4c24-affd-f592287a7572'] }),
  ),
  location: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Location to which to PUT document Payload'),
      v.metadata({
        examples: ['https://sandbox-api.va.gov/services_user_content/vba_documents/{idpath}'],
      }),
    ),
  ),
  status: v.pipe(
    v.picklist(['pending', 'uploaded', 'received', 'processing', 'success', 'vbms', 'error']),
    v.description('Document upload status.\n'),
    v.metadata({ examples: ['pending'] }),
  ),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The last time the submission was updated'),
      v.metadata({ examples: ['2018-07-30T17:31:15.958Z'] }),
    ),
  ),
  uploaded_pdf: v.optional(
    v.pipe(
      v.any(),
      v.description('Only populated after submission starts processing'),
      v.metadata({ examples: ['null'] }),
    ),
  ),
})

export type DocumentUploadAttributes = v.InferOutput<typeof DocumentUploadAttributesSchema>

export const DocumentUploadFailureSchema = v.pipe(
  v.partial(
    v.object({
      Code: v.pipe(
        v.string(),
        v.description('Error code'),
        v.metadata({ examples: ['SignatureDoesNotMatch'] }),
      ),
      Message: v.pipe(
        v.string(),
        v.description('Error detail'),
        v.metadata({
          examples: [
            'The request signature we calculated does not match the signature you provided. Check your key and signing method.',
          ],
        }),
      ),
    }),
  ),
  v.description('Document upload failed'),
)

export type DocumentUploadFailure = v.InferOutput<typeof DocumentUploadFailureSchema>

export const DocumentUploadMetadataSchema = v.pipe(
  v.object({
    businessLine: v.optional(
      v.pipe(
        v.picklist(['CMP', 'PMC', 'INS', 'EDU', 'VRE', 'BVA', 'FID', 'OTH']),
        v.description(
          'Optional parameter (can be missing or empty). The values are:<br><br>\nCMP - Compensation requests such as those related to disability, unemployment, and pandemic claims<br><br>\nPMC - Pension requests including survivor’s pension<br><br>\nINS - Insurance such as life insurance, disability insurance, and other health insurance<br><br>\nEDU - Education benefits, programs, and affiliations<br><br>\nVRE - Veteran Readiness & Employment such as employment questionnaires, employment discrimination, employment verification<br><br>\nBVA - Board of Veteran Appeals<br><br>\nFID - Fiduciary / financial appointee, including family member benefits<br><br>\nOTH - Other (this value if used, will be treated as CMP)<br>\n',
        ),
        v.metadata({ examples: ['CMP'] }),
      ),
    ),
    docType: v.optional(
      v.pipe(
        v.string(),
        v.description('VBA form number of the document'),
        v.metadata({ examples: ['21-22'] }),
      ),
    ),
    fileNumber: v.pipe(
      v.pipe(v.string(), v.regex(/^\d{8,9}$/)),
      v.description(
        "The Veteran's file number is exactly 9 digits with no alpha characters, hyphens, spaces or punctuation. In most cases, this is the Veteran's SSN but may also be an 8 digit BIRL number. If no file number has been established or if it is unknown, the application should use the Veteran's SSN and the file number will be associated with the submission later in the process. Incorrect file numbers can cause delays.",
      ),
      v.metadata({ examples: ['999887777'] }),
    ),
    source: v.pipe(
      v.string(),
      v.description('System, installation, or entity submitting the document'),
      v.metadata({ examples: ['MyVSO'] }),
    ),
    veteranFirstName: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z\-\/\s]{1,50}$/)),
      v.description(
        'Veteran first name. Cannot be missing or empty or longer than 50 characters. Only upper/lower case letters, hyphens(-), spaces and forward-slash(/) allowed.',
      ),
      v.metadata({ examples: ['Jane'] }),
    ),
    veteranLastName: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z\-\/\s]{1,50}$/)),
      v.description(
        'Veteran last name. Cannot be missing or empty or longer than 50 characters. Only upper/lower case letters, hyphens(-), spaces and forward-slash(/) allowed.',
      ),
      v.metadata({ examples: ['Doe-Smith'] }),
    ),
    zipCode: v.pipe(
      v.string(),
      v.description(
        "Veteran zip code. Either five digits (XXXXX) or five digits then four digits separated by a hyphen (XXXXX-XXXX). Use '00000' for Veterans with non-US addresses.",
      ),
      v.metadata({ examples: ['20571'] }),
    ),
  }),
  v.description('Identifying properties about the document payload being submitted'),
)

export type DocumentUploadMetadata = v.InferOutput<typeof DocumentUploadMetadataSchema>

export const DocumentUploadPathSchema = v.pipe(
  v.object({
    attributes: DocumentUploadAttributesSchema,
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('JSON API identifier'),
      v.metadata({ examples: ['6d8433c1-cd55-4c24-affd-f592287a7572'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('JSON API type specification'),
      v.metadata({ examples: ['document_upload'] }),
    ),
  }),
  v.description('Status record for a previously initiated document submission.'),
)

export type DocumentUploadPath = v.InferOutput<typeof DocumentUploadPathSchema>

export const PdfDimensionAttributesSchema = v.object({
  height: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The document height'),
    v.metadata({ examples: ['11.0'] }),
  ),
  oversized_pdf: v.pipe(
    v.boolean(),
    v.description('Indicates if this is an oversized PDF (greater than 21x21)'),
    v.metadata({ examples: ['false'] }),
  ),
  width: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The document width'),
    v.metadata({ examples: ['8.5'] }),
  ),
})

export type PdfDimensionAttributes = v.InferOutput<typeof PdfDimensionAttributesSchema>

export const PdfUploadAttributesSchema = v.pipe(
  v.looseObject({
    content: v.partial(
      v.object({
        attachments: v.array(
          v.partial(
            v.object({
              dimensions: PdfDimensionAttributesSchema,
              page_count: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of pages in this attachment'),
                v.metadata({ examples: ['2'] }),
              ),
            }),
          ),
        ),
        dimensions: PdfDimensionAttributesSchema,
        page_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of pages solely in this PDF document'),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    total_documents: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of documents contained in this upload'),
      v.metadata({ examples: ['2'] }),
    ),
    total_pages: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of pages contained in this upload'),
      v.metadata({ examples: ['3'] }),
    ),
  }),
  v.check((input) => ['dimensions', 'attachments'].every((key) => key in input)),
)

export type PdfUploadAttributes = v.InferOutput<typeof PdfUploadAttributesSchema>

export const DocumentUploadStatusAttributesSchema = v.object({
  code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
      ),
    ),
  ),
  detail: v.optional(
    v.pipe(
      v.string(),
      v.description('Human readable error detail. Only present if status = "error"'),
    ),
  ),
  guid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The document upload identifier'),
    v.metadata({ examples: ['6d8433c1-cd55-4c24-affd-f592287a7572'] }),
  ),
  message: v.optional(
    v.pipe(
      v.string(),
      v.description('Human readable error description. Only present if status = "error"'),
    ),
  ),
  status: v.pipe(
    v.picklist(['pending', 'uploaded', 'received', 'processing', 'success', 'vbms', 'error']),
    v.description('Document upload status.\n'),
    v.metadata({ examples: ['received'] }),
  ),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The last time the submission was updated'),
      v.metadata({ examples: ['2018-07-30T17:31:15.958Z'] }),
    ),
  ),
  uploaded_pdf: v.optional(PdfUploadAttributesSchema),
})

export type DocumentUploadStatusAttributes = v.InferOutput<
  typeof DocumentUploadStatusAttributesSchema
>

export const DocumentUploadStatusSchema = v.pipe(
  v.object({
    attributes: DocumentUploadStatusAttributesSchema,
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('JSON API identifier'),
      v.metadata({ examples: ['6d8433c1-cd55-4c24-affd-f592287a7572'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('JSON API type specification'),
      v.metadata({ examples: ['document_upload'] }),
    ),
  }),
  v.description('Status record for a previously initiated document submission.'),
)

export type DocumentUploadStatus = v.InferOutput<typeof DocumentUploadStatusSchema>

export const DocumentUploadStatusGuidListSchema = v.object({
  ids: v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6d8433c1-cd55-4c24-affd-f592287a7572'] }),
        ),
      ),
      v.minLength(1),
      v.maxLength(1000),
    ),
    v.description('List of IDs for previous document upload submissions'),
  ),
})

export type DocumentUploadStatusGuidList = v.InferOutput<typeof DocumentUploadStatusGuidListSchema>

export const DocumentUploadStatusReportSchema = v.array(DocumentUploadStatusSchema)

export type DocumentUploadStatusReport = v.InferOutput<typeof DocumentUploadStatusReportSchema>

export const DocumentUploadSubmissionAttributesSchema = v.intersect([
  v.pipe(
    v.looseObject({}),
    v.check((input) => ['location'].every((key) => key in input)),
  ),
  DocumentUploadStatusAttributesSchema,
])

export type DocumentUploadSubmissionAttributes = v.InferOutput<
  typeof DocumentUploadSubmissionAttributesSchema
>

export const DocumentUploadSubmissionSchema = v.pipe(
  v.object({
    attributes: DocumentUploadSubmissionAttributesSchema,
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('JSON API Identifier'),
      v.metadata({ examples: ['6d8433c1-cd55-4c24-affd-f592287a7572'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('JSON API type specification'),
      v.metadata({ examples: ['document_upload'] }),
    ),
  }),
  v.description(
    'Record of requested document submission. Includes the location to which the document payload is to be uploaded',
  ),
)

export type DocumentUploadSubmission = v.InferOutput<typeof DocumentUploadSubmissionSchema>

export const DocumentValidationErrorModelSchema = v.pipe(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description(
        'Error detail\n\nPossible values:\n* Document was not provided\n* Document is not a PDF\n* Document exceeds the file size limit of 100 MB\n* Document exceeds the page size limit of 21 in. x 21 in.\n* Document is locked with a user password\n* Document is not a valid PDF\n',
      ),
      v.metadata({ examples: ['Document is locked with a user password'] }),
    ),
    status: v.pipe(v.string(), v.description('HTTP error code'), v.metadata({ examples: ['422'] })),
    title: v.pipe(
      v.string(),
      v.description('Error title'),
      v.metadata({ examples: ['Document failed validation'] }),
    ),
  }),
  v.description('Error returned from the document validation endpoint.'),
)

export type DocumentValidationErrorModel = v.InferOutput<typeof DocumentValidationErrorModelSchema>

export const ErrorModelSchema = v.pipe(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description('A more detailed message about why an error occurred'),
      v.metadata({
        examples: [
          'DOC104 - Upload rejected by upstream system. Processing failed and upload must be resubmitted',
        ],
      }),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Standard HTTP Status returned with Error'),
      v.metadata({ examples: ['422'] }),
    ),
  }),
  v.description('Errors with some details for the given request'),
)

export type ErrorModel = v.InferOutput<typeof ErrorModelSchema>

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const putPathHandler = defineHandler({
  header: v.partial(v.object({ 'content-md5': v.string() })),
})

export const postUploadsHandler = defineHandler({
  response: v.object({ data: DocumentUploadPathSchema }),
})

export const postUploadsReportHandler = defineHandler({
  json: DocumentUploadStatusGuidListSchema,
  response: v.object({ data: DocumentUploadStatusReportSchema }),
})

export const postUploadsValidateDocumentHandler = defineHandler({
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({
          attributes: v.partial(
            v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['valid'] })) }),
          ),
          type: v.pipe(
            v.string(),
            v.description('schema type'),
            v.metadata({ examples: ['documentValidation'] }),
          ),
        }),
      ),
    }),
  ),
})

export const getUploadsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.object({ data: DocumentUploadStatusSchema }),
})

export const getUploadsIdDownloadHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})
