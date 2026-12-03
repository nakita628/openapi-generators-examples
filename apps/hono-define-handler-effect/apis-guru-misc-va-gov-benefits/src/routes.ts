import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const DocumentUploadAttributesSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
    }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human readable error detail. Only present if status = "error"',
    }),
  ),
  guid: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The document upload identifier',
    jsonSchemaExamples: ['6d8433c1-cd55-4c24-affd-f592287a7572'],
  }),
  location: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Location to which to PUT document Payload',
      jsonSchemaExamples: [
        'https://sandbox-api.va.gov/services_user_content/vba_documents/{idpath}',
      ],
    }),
  ),
  status: Schema.Literals([
    'pending',
    'uploaded',
    'received',
    'processing',
    'success',
    'vbms',
    'error',
  ]).annotate({ description: 'Document upload status.\n', jsonSchemaExamples: ['pending'] }),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The last time the submission was updated',
      jsonSchemaExamples: ['2018-07-30T17:31:15.958Z'],
    }),
  ),
  uploaded_pdf: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Only populated after submission starts processing',
      jsonSchemaExamples: ['null'],
    }),
  ),
})

export type DocumentUploadAttributes = Schema.Schema.Type<typeof DocumentUploadAttributesSchema>

export const DocumentUploadFailureSchema = Schema.Struct({
  Code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error code',
      jsonSchemaExamples: ['SignatureDoesNotMatch'],
    }),
  ),
  Message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error detail',
      jsonSchemaExamples: [
        'The request signature we calculated does not match the signature you provided. Check your key and signing method.',
      ],
    }),
  ),
}).annotate({ description: 'Document upload failed' })

export type DocumentUploadFailure = Schema.Schema.Type<typeof DocumentUploadFailureSchema>

export const DocumentUploadMetadataSchema = Schema.Struct({
  businessLine: Schema.optionalKey(
    Schema.Literals(['CMP', 'PMC', 'INS', 'EDU', 'VRE', 'BVA', 'FID', 'OTH']).annotate({
      description:
        'Optional parameter (can be missing or empty). The values are:<br><br>\nCMP - Compensation requests such as those related to disability, unemployment, and pandemic claims<br><br>\nPMC - Pension requests including survivor’s pension<br><br>\nINS - Insurance such as life insurance, disability insurance, and other health insurance<br><br>\nEDU - Education benefits, programs, and affiliations<br><br>\nVRE - Veteran Readiness & Employment such as employment questionnaires, employment discrimination, employment verification<br><br>\nBVA - Board of Veteran Appeals<br><br>\nFID - Fiduciary / financial appointee, including family member benefits<br><br>\nOTH - Other (this value if used, will be treated as CMP)<br>\n',
      jsonSchemaExamples: ['CMP'],
    }),
  ),
  docType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'VBA form number of the document',
      jsonSchemaExamples: ['21-22'],
    }),
  ),
  fileNumber: Schema.String.check(Schema.isPattern(/^\d{8,9}$/)).annotate({
    description:
      "The Veteran's file number is exactly 9 digits with no alpha characters, hyphens, spaces or punctuation. In most cases, this is the Veteran's SSN but may also be an 8 digit BIRL number. If no file number has been established or if it is unknown, the application should use the Veteran's SSN and the file number will be associated with the submission later in the process. Incorrect file numbers can cause delays.",
    jsonSchemaExamples: ['999887777'],
  }),
  source: Schema.String.annotate({
    description: 'System, installation, or entity submitting the document',
    jsonSchemaExamples: ['MyVSO'],
  }),
  veteranFirstName: Schema.String.check(Schema.isPattern(/^[a-zA-Z\-\/\s]{1,50}$/)).annotate({
    description:
      'Veteran first name. Cannot be missing or empty or longer than 50 characters. Only upper/lower case letters, hyphens(-), spaces and forward-slash(/) allowed.',
    jsonSchemaExamples: ['Jane'],
  }),
  veteranLastName: Schema.String.check(Schema.isPattern(/^[a-zA-Z\-\/\s]{1,50}$/)).annotate({
    description:
      'Veteran last name. Cannot be missing or empty or longer than 50 characters. Only upper/lower case letters, hyphens(-), spaces and forward-slash(/) allowed.',
    jsonSchemaExamples: ['Doe-Smith'],
  }),
  zipCode: Schema.String.annotate({
    description:
      "Veteran zip code. Either five digits (XXXXX) or five digits then four digits separated by a hyphen (XXXXX-XXXX). Use '00000' for Veterans with non-US addresses.",
    jsonSchemaExamples: ['20571'],
  }),
}).annotate({ description: 'Identifying properties about the document payload being submitted' })

export type DocumentUploadMetadata = Schema.Schema.Type<typeof DocumentUploadMetadataSchema>

export const DocumentUploadPathSchema = Schema.Struct({
  attributes: DocumentUploadAttributesSchema,
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'JSON API identifier',
    jsonSchemaExamples: ['6d8433c1-cd55-4c24-affd-f592287a7572'],
  }),
  type: Schema.String.annotate({
    description: 'JSON API type specification',
    jsonSchemaExamples: ['document_upload'],
  }),
}).annotate({ description: 'Status record for a previously initiated document submission.' })

export type DocumentUploadPath = Schema.Schema.Type<typeof DocumentUploadPathSchema>

export const PdfDimensionAttributesSchema = Schema.Struct({
  height: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The document height',
    jsonSchemaExamples: ['11.0'],
  }),
  oversized_pdf: Schema.Boolean.annotate({
    description: 'Indicates if this is an oversized PDF (greater than 21x21)',
    jsonSchemaExamples: ['false'],
  }),
  width: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The document width',
    jsonSchemaExamples: ['8.5'],
  }),
})

export type PdfDimensionAttributes = Schema.Schema.Type<typeof PdfDimensionAttributesSchema>

export const PdfUploadAttributesSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.Struct({
      attachments: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            dimensions: Schema.optionalKey(PdfDimensionAttributesSchema),
            page_count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of pages in this attachment',
                jsonSchemaExamples: ['2'],
              }),
            ),
          }),
        ),
      ),
      dimensions: Schema.optionalKey(PdfDimensionAttributesSchema),
      page_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of pages solely in this PDF document',
          jsonSchemaExamples: ['1'],
        }),
      ),
    }),
    total_documents: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of documents contained in this upload',
      jsonSchemaExamples: ['2'],
    }),
    total_pages: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of pages contained in this upload',
      jsonSchemaExamples: ['3'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['dimensions', 'attachments'].every((key) => key in input)))

export type PdfUploadAttributes = Schema.Schema.Type<typeof PdfUploadAttributesSchema>

export const DocumentUploadStatusAttributesSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
    }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human readable error detail. Only present if status = "error"',
    }),
  ),
  guid: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The document upload identifier',
    jsonSchemaExamples: ['6d8433c1-cd55-4c24-affd-f592287a7572'],
  }),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human readable error description. Only present if status = "error"',
    }),
  ),
  status: Schema.Literals([
    'pending',
    'uploaded',
    'received',
    'processing',
    'success',
    'vbms',
    'error',
  ]).annotate({ description: 'Document upload status.\n', jsonSchemaExamples: ['received'] }),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The last time the submission was updated',
      jsonSchemaExamples: ['2018-07-30T17:31:15.958Z'],
    }),
  ),
  uploaded_pdf: Schema.optionalKey(PdfUploadAttributesSchema),
})

export type DocumentUploadStatusAttributes = Schema.Schema.Type<
  typeof DocumentUploadStatusAttributesSchema
>

export const DocumentUploadStatusSchema = Schema.Struct({
  attributes: DocumentUploadStatusAttributesSchema,
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'JSON API identifier',
    jsonSchemaExamples: ['6d8433c1-cd55-4c24-affd-f592287a7572'],
  }),
  type: Schema.String.annotate({
    description: 'JSON API type specification',
    jsonSchemaExamples: ['document_upload'],
  }),
}).annotate({ description: 'Status record for a previously initiated document submission.' })

export type DocumentUploadStatus = Schema.Schema.Type<typeof DocumentUploadStatusSchema>

export const DocumentUploadStatusGuidListSchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['6d8433c1-cd55-4c24-affd-f592287a7572'],
    }),
  )
    .check(Schema.isMinLength(1), Schema.isMaxLength(1000))
    .annotate({ description: 'List of IDs for previous document upload submissions' }),
})

export type DocumentUploadStatusGuidList = Schema.Schema.Type<
  typeof DocumentUploadStatusGuidListSchema
>

export const DocumentUploadStatusReportSchema = Schema.Array(DocumentUploadStatusSchema)

export type DocumentUploadStatusReport = Schema.Schema.Type<typeof DocumentUploadStatusReportSchema>

export const DocumentUploadSubmissionAttributesSchema = (() => {
  const M0 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['location'].every((key) => key in input)))
  const M1 = DocumentUploadStatusAttributesSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DocumentUploadSubmissionAttributes = Schema.Schema.Type<
  typeof DocumentUploadSubmissionAttributesSchema
>

export const DocumentUploadSubmissionSchema = Schema.Struct({
  attributes: DocumentUploadSubmissionAttributesSchema,
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'JSON API Identifier',
    jsonSchemaExamples: ['6d8433c1-cd55-4c24-affd-f592287a7572'],
  }),
  type: Schema.String.annotate({
    description: 'JSON API type specification',
    jsonSchemaExamples: ['document_upload'],
  }),
}).annotate({
  description:
    'Record of requested document submission. Includes the location to which the document payload is to be uploaded',
})

export type DocumentUploadSubmission = Schema.Schema.Type<typeof DocumentUploadSubmissionSchema>

export const DocumentValidationErrorModelSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description:
      'Error detail\n\nPossible values:\n* Document was not provided\n* Document is not a PDF\n* Document exceeds the file size limit of 100 MB\n* Document exceeds the page size limit of 21 in. x 21 in.\n* Document is locked with a user password\n* Document is not a valid PDF\n',
    jsonSchemaExamples: ['Document is locked with a user password'],
  }),
  status: Schema.String.annotate({ description: 'HTTP error code', jsonSchemaExamples: ['422'] }),
  title: Schema.String.annotate({
    description: 'Error title',
    jsonSchemaExamples: ['Document failed validation'],
  }),
}).annotate({ description: 'Error returned from the document validation endpoint.' })

export type DocumentValidationErrorModel = Schema.Schema.Type<
  typeof DocumentValidationErrorModelSchema
>

export const ErrorModelSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'A more detailed message about why an error occurred',
    jsonSchemaExamples: [
      'DOC104 - Upload rejected by upstream system. Processing failed and upload must be resubmitted',
    ],
  }),
  status: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Standard HTTP Status returned with Error',
    jsonSchemaExamples: ['422'],
  }),
}).annotate({ description: 'Errors with some details for the given request' })

export type ErrorModel = Schema.Schema.Type<typeof ErrorModelSchema>

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const putPathHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'content-md5': Schema.optionalKey(Schema.String) }),
  ),
})

export const postUploadsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: DocumentUploadPathSchema })),
})

export const postUploadsReportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DocumentUploadStatusGuidListSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: DocumentUploadStatusReportSchema })),
})

export const postUploadsValidateDocumentHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          attributes: Schema.optionalKey(
            Schema.Struct({
              status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['valid'] })),
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'schema type',
              jsonSchemaExamples: ['documentValidation'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getUploadsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: DocumentUploadStatusSchema })),
})

export const getUploadsIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})
