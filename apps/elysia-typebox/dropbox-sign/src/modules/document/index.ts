import { Elysia } from 'elysia'
import {
  DocumentFieldDetectionRequestSchema,
  DocumentFieldDetectionResponseSchema,
  DocumentFieldDetectionResponseDetectionResultSchema,
  ErrorResponseSchema,
  ErrorResponseErrorSchema,
  SubFormFieldGroupSchema,
  SubFormFieldsPerDocumentBaseSchema,
  WarningResponseSchema,
} from '../../components/schemas'
import { DocumentModel } from './model'

export const document = new Elysia()
  .model({
    DocumentFieldDetectionRequest: DocumentFieldDetectionRequestSchema,
    DocumentFieldDetectionResponse: DocumentFieldDetectionResponseSchema,
    DocumentFieldDetectionResponseDetectionResult:
      DocumentFieldDetectionResponseDetectionResultSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseError: ErrorResponseErrorSchema,
    SubFormFieldGroup: SubFormFieldGroupSchema,
    SubFormFieldsPerDocumentBase: SubFormFieldsPerDocumentBaseSchema,
    WarningResponse: WarningResponseSchema,
  })
  .post('/document/detect_fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DocumentFieldDetectionRequest',
    response: { 200: 'DocumentFieldDetectionResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Document'],
      summary: 'Detect Document Fields',
      description:
        'Detects form fields in a PDF document using either PDF form annotations or Dropbox Sign text tags.',
      operationId: 'documentDetectFields',
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    },
  })
