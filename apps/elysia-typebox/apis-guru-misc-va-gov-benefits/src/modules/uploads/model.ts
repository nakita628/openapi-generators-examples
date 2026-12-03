import { t, type UnwrapSchema } from 'elysia'
import {
  DocumentUploadPathSchema,
  DocumentUploadStatusSchema,
  DocumentUploadStatusReportSchema,
  DocumentValidationErrorModelSchema,
  ErrorModelSchema,
} from '../../components/schemas'

export const UploadsModel = {
  postBenefitsDocumentUploadResponse202: t.Object({ data: DocumentUploadPathSchema }),
  postBenefitsDocumentUploadResponse401: t.Object({
    Message: t.Optional(t.String({ example: 'Unauthorized Request', description: 'Error detail' })),
  }),
  postBenefitsDocumentUploadResponse403: t.Object({
    Message: t.Optional(
      t.String({ example: 'Invalid authentication credentials', description: 'Error detail' }),
    ),
  }),
  postBenefitsDocumentUploadResponse422: t.Object({ errors: t.Array(ErrorModelSchema) }),
  postBenefitsDocumentUploadResponse429: t.Object({
    Message: t.Optional(t.String({ example: 'API rate limit exceeded', description: 'message' })),
  }),
  postBenefitsDocumentUploadResponse500: t.Object({
    code: t.Optional(
      t.String({
        example: 500,
        description:
          'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
      }),
    ),
    detail: t.Optional(
      t.String({
        example: 'Internal server error',
        description: 'Human readable error detail. Only present if status = "error"',
      }),
    ),
    status: t.Optional(
      t.String({
        example: 500,
        description:
          'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Internal server error',
        description: 'Human readable title description.',
      }),
    ),
  }),
  getBenefitsDocumentUploadStatusReportResponse200: t.Object({
    data: DocumentUploadStatusReportSchema,
  }),
  getBenefitsDocumentUploadStatusReportResponse401: t.Object({
    Message: t.Optional(t.String({ example: 'Unauthorized Request', description: 'Error detail' })),
  }),
  getBenefitsDocumentUploadStatusReportResponse403: t.Object({
    Message: t.Optional(
      t.String({ example: 'Invalid authentication credentials', description: 'Error detail' }),
    ),
  }),
  getBenefitsDocumentUploadStatusReportResponse422: t.Object({ errors: t.Array(ErrorModelSchema) }),
  getBenefitsDocumentUploadStatusReportResponse429: t.Object({
    Message: t.Optional(t.String({ example: 'API rate limit exceeded', description: 'message' })),
  }),
  getBenefitsDocumentUploadStatusReportResponse500: t.Object({
    code: t.Optional(
      t.String({
        example: 500,
        description:
          'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
      }),
    ),
    detail: t.Optional(
      t.String({
        example: 'Internal server error',
        description: 'Human readable error detail. Only present if status = "error"',
      }),
    ),
    status: t.Optional(
      t.String({
        example: 500,
        description:
          'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Internal server error',
        description: 'Human readable title description.',
      }),
    ),
  }),
  postBenefitsDocumentUploadValidateDocumentResponse200: t.Object({
    data: t.Optional(
      t.Object({
        attributes: t.Optional(t.Object({ status: t.Optional(t.String({ example: 'valid' })) })),
        type: t.Optional(t.String({ example: 'documentValidation', description: 'schema type' })),
      }),
    ),
  }),
  postBenefitsDocumentUploadValidateDocumentResponse401: t.Object({
    Message: t.Optional(t.String({ example: 'Unauthorized Request', description: 'Error detail' })),
  }),
  postBenefitsDocumentUploadValidateDocumentResponse403: t.Object({
    Message: t.Optional(
      t.String({ example: 'Invalid authentication credentials', description: 'Error detail' }),
    ),
  }),
  postBenefitsDocumentUploadValidateDocumentResponse422: t.Object({
    errors: t.Array(DocumentValidationErrorModelSchema),
  }),
  postBenefitsDocumentUploadValidateDocumentResponse429: t.Object({
    Message: t.Optional(t.String({ example: 'API rate limit exceeded', description: 'message' })),
  }),
  postBenefitsDocumentUploadValidateDocumentResponse500: t.Object({
    code: t.Optional(
      t.String({
        example: 500,
        description:
          'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
      }),
    ),
    detail: t.Optional(
      t.String({
        example: 'Internal server error',
        description: 'Human readable error detail. Only present if status = "error"',
      }),
    ),
    status: t.Optional(
      t.String({
        example: 500,
        description:
          'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Internal server error',
        description: 'Human readable title description.',
      }),
    ),
  }),
  getBenefitsDocumentUploadStatusParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getBenefitsDocumentUploadStatusResponse200: t.Object({ data: DocumentUploadStatusSchema }),
  getBenefitsDocumentUploadStatusResponse401: t.Object({
    Message: t.Optional(t.String({ example: 'Unauthorized Request', description: 'Error detail' })),
  }),
  getBenefitsDocumentUploadStatusResponse403: t.Object({
    Message: t.Optional(
      t.String({ example: 'Invalid authentication credentials', description: 'Error detail' }),
    ),
  }),
  getBenefitsDocumentUploadStatusResponse404: t.Object({
    code: t.Optional(
      t.String({
        example: 404,
        description:
          'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
      }),
    ),
    detail: t.Optional(
      t.String({
        example: 'The record identified by {{id}} could not be found',
        description: 'Human readable error detail. Only present if status = "error"',
      }),
    ),
    status: t.Optional(
      t.String({
        example: 404,
        description:
          'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
      }),
    ),
    title: t.Optional(
      t.String({ example: 'Record not found', description: 'Human readable title description.' }),
    ),
  }),
  getBenefitsDocumentUploadStatusResponse429: t.Object({
    Message: t.Optional(t.String({ example: 'API rate limit exceeded', description: 'message' })),
  }),
  getBenefitsDocumentUploadStatusResponse500: t.Object({
    code: t.Optional(
      t.String({
        example: 500,
        description:
          'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
      }),
    ),
    detail: t.Optional(
      t.String({
        example: 'Internal server error',
        description: 'Human readable error detail. Only present if status = "error"',
      }),
    ),
    status: t.Optional(
      t.String({
        example: 500,
        description:
          'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Internal server error',
        description: 'Human readable title description.',
      }),
    ),
  }),
  getBenefitsDocumentUploadDownloadParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getBenefitsDocumentUploadDownloadResponse401: t.Object({
    Message: t.Optional(t.String({ example: 'Unauthorized Request', description: 'Error detail' })),
  }),
  getBenefitsDocumentUploadDownloadResponse403: t.Object({
    Message: t.Optional(
      t.String({ example: 'Invalid authentication credentials', description: 'Error detail' }),
    ),
  }),
  getBenefitsDocumentUploadDownloadResponse404: t.Object({
    code: t.Optional(
      t.String({
        example: 404,
        description:
          'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
      }),
    ),
    detail: t.Optional(
      t.String({
        example: 'The record identified by {{id}} could not be found',
        description: 'Human readable error detail. Only present if status = "error"',
      }),
    ),
    status: t.Optional(
      t.String({
        example: 404,
        description:
          'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
      }),
    ),
    title: t.Optional(
      t.String({ example: 'Record not found', description: 'Human readable title description.' }),
    ),
  }),
  getBenefitsDocumentUploadDownloadResponse429: t.Object({
    Message: t.Optional(t.String({ example: 'API rate limit exceeded', description: 'message' })),
  }),
  getBenefitsDocumentUploadDownloadResponse500: t.Object({
    code: t.Optional(
      t.String({
        example: 500,
        description:
          'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
      }),
    ),
    detail: t.Optional(
      t.String({
        example: 'Internal server error',
        description: 'Human readable error detail. Only present if status = "error"',
      }),
    ),
    status: t.Optional(
      t.String({
        example: 500,
        description:
          'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Internal server error',
        description: 'Human readable title description.',
      }),
    ),
  }),
} as const

export type UploadsModel = {
  [k in keyof typeof UploadsModel]: UnwrapSchema<(typeof UploadsModel)[k]>
}
