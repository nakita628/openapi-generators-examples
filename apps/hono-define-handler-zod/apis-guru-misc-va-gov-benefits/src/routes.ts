import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DocumentUploadAttributesSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
    })
    .exactOptional(),
  detail: z
    .string()
    .meta({ description: 'Human readable error detail. Only present if status = "error"' })
    .exactOptional(),
  guid: z
    .uuid()
    .meta({
      description: 'The document upload identifier',
      examples: ['6d8433c1-cd55-4c24-affd-f592287a7572'],
    }),
  location: z
    .url()
    .meta({
      description: 'Location to which to PUT document Payload',
      examples: ['https://sandbox-api.va.gov/services_user_content/vba_documents/{idpath}'],
    })
    .exactOptional(),
  status: z
    .enum(['pending', 'uploaded', 'received', 'processing', 'success', 'vbms', 'error'])
    .meta({ description: 'Document upload status.\n', examples: ['pending'] }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The last time the submission was updated',
      examples: ['2018-07-30T17:31:15.958Z'],
    })
    .exactOptional(),
  uploaded_pdf: z
    .any()
    .meta({ description: 'Only populated after submission starts processing', examples: ['null'] })
    .exactOptional(),
})

export type DocumentUploadAttributes = z.infer<typeof DocumentUploadAttributesSchema>

export const DocumentUploadFailureSchema = z
  .object({
    Code: z
      .string()
      .meta({ description: 'Error code', examples: ['SignatureDoesNotMatch'] })
      .exactOptional(),
    Message: z
      .string()
      .meta({
        description: 'Error detail',
        examples: [
          'The request signature we calculated does not match the signature you provided. Check your key and signing method.',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Document upload failed' })

export type DocumentUploadFailure = z.infer<typeof DocumentUploadFailureSchema>

export const DocumentUploadMetadataSchema = z
  .object({
    businessLine: z
      .enum(['CMP', 'PMC', 'INS', 'EDU', 'VRE', 'BVA', 'FID', 'OTH'])
      .meta({
        description:
          'Optional parameter (can be missing or empty). The values are:<br><br>\nCMP - Compensation requests such as those related to disability, unemployment, and pandemic claims<br><br>\nPMC - Pension requests including survivor’s pension<br><br>\nINS - Insurance such as life insurance, disability insurance, and other health insurance<br><br>\nEDU - Education benefits, programs, and affiliations<br><br>\nVRE - Veteran Readiness & Employment such as employment questionnaires, employment discrimination, employment verification<br><br>\nBVA - Board of Veteran Appeals<br><br>\nFID - Fiduciary / financial appointee, including family member benefits<br><br>\nOTH - Other (this value if used, will be treated as CMP)<br>\n',
        examples: ['CMP'],
      })
      .exactOptional(),
    docType: z
      .string()
      .meta({ description: 'VBA form number of the document', examples: ['21-22'] })
      .exactOptional(),
    fileNumber: z
      .string()
      .regex(/^\d{8,9}$/)
      .meta({
        description:
          "The Veteran's file number is exactly 9 digits with no alpha characters, hyphens, spaces or punctuation. In most cases, this is the Veteran's SSN but may also be an 8 digit BIRL number. If no file number has been established or if it is unknown, the application should use the Veteran's SSN and the file number will be associated with the submission later in the process. Incorrect file numbers can cause delays.",
        examples: ['999887777'],
      }),
    source: z
      .string()
      .meta({
        description: 'System, installation, or entity submitting the document',
        examples: ['MyVSO'],
      }),
    veteranFirstName: z
      .string()
      .regex(/^[a-zA-Z\-\/\s]{1,50}$/)
      .meta({
        description:
          'Veteran first name. Cannot be missing or empty or longer than 50 characters. Only upper/lower case letters, hyphens(-), spaces and forward-slash(/) allowed.',
        examples: ['Jane'],
      }),
    veteranLastName: z
      .string()
      .regex(/^[a-zA-Z\-\/\s]{1,50}$/)
      .meta({
        description:
          'Veteran last name. Cannot be missing or empty or longer than 50 characters. Only upper/lower case letters, hyphens(-), spaces and forward-slash(/) allowed.',
        examples: ['Doe-Smith'],
      }),
    zipCode: z
      .string()
      .meta({
        description:
          "Veteran zip code. Either five digits (XXXXX) or five digits then four digits separated by a hyphen (XXXXX-XXXX). Use '00000' for Veterans with non-US addresses.",
        examples: ['20571'],
      }),
  })
  .meta({ description: 'Identifying properties about the document payload being submitted' })

export type DocumentUploadMetadata = z.infer<typeof DocumentUploadMetadataSchema>

export const DocumentUploadPathSchema = z
  .object({
    attributes: DocumentUploadAttributesSchema,
    id: z
      .uuid()
      .meta({
        description: 'JSON API identifier',
        examples: ['6d8433c1-cd55-4c24-affd-f592287a7572'],
      }),
    type: z
      .string()
      .meta({ description: 'JSON API type specification', examples: ['document_upload'] }),
  })
  .meta({ description: 'Status record for a previously initiated document submission.' })

export type DocumentUploadPath = z.infer<typeof DocumentUploadPathSchema>

export const PdfDimensionAttributesSchema = z.object({
  height: z.int().meta({ description: 'The document height', examples: ['11.0'] }),
  oversized_pdf: z
    .boolean()
    .meta({
      description: 'Indicates if this is an oversized PDF (greater than 21x21)',
      examples: ['false'],
    }),
  width: z.int().meta({ description: 'The document width', examples: ['8.5'] }),
})

export type PdfDimensionAttributes = z.infer<typeof PdfDimensionAttributesSchema>

export const PdfUploadAttributesSchema = z
  .looseObject({
    content: z.object({
      attachments: z
        .array(
          z.object({
            dimensions: PdfDimensionAttributesSchema.exactOptional(),
            page_count: z
              .int()
              .meta({ description: 'The number of pages in this attachment', examples: ['2'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      dimensions: PdfDimensionAttributesSchema.exactOptional(),
      page_count: z
        .int()
        .meta({
          description: 'The total number of pages solely in this PDF document',
          examples: ['1'],
        })
        .exactOptional(),
    }),
    total_documents: z
      .int()
      .meta({
        description: 'The total number of documents contained in this upload',
        examples: ['2'],
      }),
    total_pages: z
      .int()
      .meta({ description: 'The total number of pages contained in this upload', examples: ['3'] }),
  })
  .refine((val) => ['dimensions', 'attachments'].every((key) => key in val))

export type PdfUploadAttributes = z.infer<typeof PdfUploadAttributesSchema>

export const DocumentUploadStatusAttributesSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
    })
    .exactOptional(),
  detail: z
    .string()
    .meta({ description: 'Human readable error detail. Only present if status = "error"' })
    .exactOptional(),
  guid: z
    .uuid()
    .meta({
      description: 'The document upload identifier',
      examples: ['6d8433c1-cd55-4c24-affd-f592287a7572'],
    }),
  message: z
    .string()
    .meta({ description: 'Human readable error description. Only present if status = "error"' })
    .exactOptional(),
  status: z
    .enum(['pending', 'uploaded', 'received', 'processing', 'success', 'vbms', 'error'])
    .meta({ description: 'Document upload status.\n', examples: ['received'] }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The last time the submission was updated',
      examples: ['2018-07-30T17:31:15.958Z'],
    })
    .exactOptional(),
  uploaded_pdf: PdfUploadAttributesSchema.exactOptional(),
})

export type DocumentUploadStatusAttributes = z.infer<typeof DocumentUploadStatusAttributesSchema>

export const DocumentUploadStatusSchema = z
  .object({
    attributes: DocumentUploadStatusAttributesSchema,
    id: z
      .uuid()
      .meta({
        description: 'JSON API identifier',
        examples: ['6d8433c1-cd55-4c24-affd-f592287a7572'],
      }),
    type: z
      .string()
      .meta({ description: 'JSON API type specification', examples: ['document_upload'] }),
  })
  .meta({ description: 'Status record for a previously initiated document submission.' })

export type DocumentUploadStatus = z.infer<typeof DocumentUploadStatusSchema>

export const DocumentUploadStatusGuidListSchema = z.object({
  ids: z
    .array(z.uuid().meta({ examples: ['6d8433c1-cd55-4c24-affd-f592287a7572'] }))
    .min(1)
    .max(1000)
    .meta({ description: 'List of IDs for previous document upload submissions' }),
})

export type DocumentUploadStatusGuidList = z.infer<typeof DocumentUploadStatusGuidListSchema>

export const DocumentUploadStatusReportSchema = z.array(DocumentUploadStatusSchema)

export type DocumentUploadStatusReport = z.infer<typeof DocumentUploadStatusReportSchema>

export const DocumentUploadSubmissionAttributesSchema = z.intersection(
  z.looseObject({}).refine((val) => ['location'].every((key) => key in val)),
  DocumentUploadStatusAttributesSchema,
)

export type DocumentUploadSubmissionAttributes = z.infer<
  typeof DocumentUploadSubmissionAttributesSchema
>

export const DocumentUploadSubmissionSchema = z
  .object({
    attributes: DocumentUploadSubmissionAttributesSchema,
    id: z
      .uuid()
      .meta({
        description: 'JSON API Identifier',
        examples: ['6d8433c1-cd55-4c24-affd-f592287a7572'],
      }),
    type: z
      .string()
      .meta({ description: 'JSON API type specification', examples: ['document_upload'] }),
  })
  .meta({
    description:
      'Record of requested document submission. Includes the location to which the document payload is to be uploaded',
  })

export type DocumentUploadSubmission = z.infer<typeof DocumentUploadSubmissionSchema>

export const DocumentValidationErrorModelSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description:
          'Error detail\n\nPossible values:\n* Document was not provided\n* Document is not a PDF\n* Document exceeds the file size limit of 100 MB\n* Document exceeds the page size limit of 21 in. x 21 in.\n* Document is locked with a user password\n* Document is not a valid PDF\n',
        examples: ['Document is locked with a user password'],
      }),
    status: z.string().meta({ description: 'HTTP error code', examples: ['422'] }),
    title: z
      .string()
      .meta({ description: 'Error title', examples: ['Document failed validation'] }),
  })
  .meta({ description: 'Error returned from the document validation endpoint.' })

export type DocumentValidationErrorModel = z.infer<typeof DocumentValidationErrorModelSchema>

export const ErrorModelSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'A more detailed message about why an error occurred',
        examples: [
          'DOC104 - Upload rejected by upstream system. Processing failed and upload must be resubmitted',
        ],
      }),
    status: z
      .int32()
      .meta({ description: 'Standard HTTP Status returned with Error', examples: ['422'] }),
  })
  .meta({ description: 'Errors with some details for the given request' })

export type ErrorModel = z.infer<typeof ErrorModelSchema>

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const putPathHandler = defineHandler({
  header: z.object({ 'content-md5': z.string().exactOptional() }),
})

export const postUploadsHandler = defineHandler({
  response: z.object({ data: DocumentUploadPathSchema }),
})

export const postUploadsReportHandler = defineHandler({
  json: DocumentUploadStatusGuidListSchema,
  response: z.object({ data: DocumentUploadStatusReportSchema }),
})

export const postUploadsValidateDocumentHandler = defineHandler({
  response: z.object({
    data: z
      .object({
        attributes: z
          .object({
            status: z
              .string()
              .meta({ examples: ['valid'] })
              .exactOptional(),
          })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'schema type', examples: ['documentValidation'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getUploadsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({ data: DocumentUploadStatusSchema }),
})

export const getUploadsIdDownloadHandler = defineHandler({ param: z.object({ id: z.uuid() }) })
