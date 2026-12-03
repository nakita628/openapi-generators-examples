import { Elysia } from 'elysia'
import {
  DocumentDefaultVersionDescriptionSchema,
  DocumentNameSchema,
  DocumentVersionSchema,
  DocumentVersionNameSchema,
  DocumentVersionNumberSchema,
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  InvalidDocumentSchemaVersionSchema,
  InvalidDocumentVersionSchema,
  UpdateDocumentDefaultVersionRequestSchema,
  UpdateDocumentDefaultVersionResultSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmUpdatedocumentdefaultversionModel } from './model'

export const xAmzTargetAmazonssmUpdatedocumentdefaultversion = new Elysia()
  .model({
    DocumentDefaultVersionDescription: DocumentDefaultVersionDescriptionSchema,
    DocumentName: DocumentNameSchema,
    DocumentVersion: DocumentVersionSchema,
    DocumentVersionName: DocumentVersionNameSchema,
    DocumentVersionNumber: DocumentVersionNumberSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidDocument: InvalidDocumentSchema,
    InvalidDocumentSchemaVersion: InvalidDocumentSchemaVersionSchema,
    InvalidDocumentVersion: InvalidDocumentVersionSchema,
    UpdateDocumentDefaultVersionRequest: UpdateDocumentDefaultVersionRequestSchema,
    UpdateDocumentDefaultVersionResult: UpdateDocumentDefaultVersionResultSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonssmUpdatedocumentdefaultversionModel.UpdateDocumentDefaultVersionHeaders,
    body: 'UpdateDocumentDefaultVersionRequest',
    response: {
      200: 'UpdateDocumentDefaultVersionResult',
      480: 'InternalServerError',
      481: 'InvalidDocument',
      482: 'InvalidDocumentVersion',
      483: 'InvalidDocumentSchemaVersion',
    },
    detail: {
      tags: [],
      description:
        '<p>Set the default version of a document. </p> <note> <p>If you change a document version for a State Manager association, Systems Manager immediately runs the association unless you previously specifed the <code>apply-only-at-cron-interval</code> parameter.</p> </note>',
      operationId: 'UpdateDocumentDefaultVersion',
    },
  })
