import { t, type UnwrapSchema } from 'elysia'
import { ErrorModelSchema } from '../../components/schemas'

export const PathModel = {
  putBenefitsDocumentUploadHeaders: t.Object({ 'content-md5': t.Optional(t.String()) }),
  putBenefitsDocumentUploadResponse401: t.Object({
    Message: t.Optional(t.String({ example: 'Unauthorized Request', description: 'Error detail' })),
  }),
  putBenefitsDocumentUploadResponse422: t.Object({ errors: t.Array(ErrorModelSchema) }),
  putBenefitsDocumentUploadResponse429: t.Object({
    Message: t.Optional(t.String({ example: 'API rate limit exceeded', description: 'message' })),
  }),
  putBenefitsDocumentUploadResponse500: t.Object({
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

export type PathModel = { [k in keyof typeof PathModel]: UnwrapSchema<(typeof PathModel)[k]> }
