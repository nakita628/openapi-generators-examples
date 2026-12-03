import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  ImportLensOutputSchema,
  ImportLensStatusSchema,
  InternalServerExceptionSchema,
  LensArnSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ImportlensModel } from './model'

export const importlens = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    ImportLensOutput: ImportLensOutputSchema,
    ImportLensStatus: ImportLensStatusSchema,
    InternalServerException: InternalServerExceptionSchema,
    LensArn: LensArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .put('/importLens', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ImportlensModel.ImportLensHeaders,
    body: ImportlensModel.ImportLensBody,
    response: {
      200: 'ImportLensOutput',
      480: 'ValidationException',
      481: 'ConflictException',
      482: 'ResourceNotFoundException',
      483: 'ServiceQuotaExceededException',
      484: 'InternalServerException',
      485: 'AccessDeniedException',
      486: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Import a new custom lens or update an existing custom lens.</p> <p>To update an existing custom lens, specify its ARN as the <code>LensAlias</code>. If no ARN is specified, a new custom lens is created.</p> <p>The new or updated lens will have a status of <code>DRAFT</code>. The lens cannot be applied to workloads or shared with other Amazon Web Services accounts until it\'s published with <a>CreateLensVersion</a>.</p> <p>Lenses are defined in JSON. For more information, see <a href="https://docs.aws.amazon.com/wellarchitected/latest/userguide/lenses-format-specification.html">JSON format specification</a> in the <i>Well-Architected Tool User Guide</i>.</p> <p>A custom lens cannot exceed 500 KB in size.</p> <note> <p> <b>Disclaimer</b> </p> <p>Do not include or gather personal identifiable information (PII) of end users or other identifiable individuals in or via your custom lenses. If your custom lens or those shared with you and used in your account do include or collect PII you are responsible for: ensuring that the included PII is processed in accordance with applicable law, providing adequate privacy notices, and obtaining necessary consents for processing such data.</p> </note>',
      operationId: 'ImportLens',
    },
  })
