import { Elysia, t } from 'elysia'
import {
  DocumentUploadAttributesSchema,
  DocumentUploadPathSchema,
  DocumentUploadStatusSchema,
  DocumentUploadStatusAttributesSchema,
  DocumentUploadStatusGuidListSchema,
  DocumentUploadStatusReportSchema,
  DocumentValidationErrorModelSchema,
  ErrorModelSchema,
  PdfDimensionAttributesSchema,
  PdfUploadAttributesSchema,
} from '../../components/schemas'
import { UploadsModel } from './model'

export const uploads = new Elysia()
  .model({
    DocumentUploadAttributes: DocumentUploadAttributesSchema,
    DocumentUploadPath: DocumentUploadPathSchema,
    DocumentUploadStatus: DocumentUploadStatusSchema,
    DocumentUploadStatusAttributes: DocumentUploadStatusAttributesSchema,
    DocumentUploadStatusGuidList: DocumentUploadStatusGuidListSchema,
    DocumentUploadStatusReport: DocumentUploadStatusReportSchema,
    DocumentValidationErrorModel: DocumentValidationErrorModelSchema,
    ErrorModel: ErrorModelSchema,
    PdfDimensionAttributes: PdfDimensionAttributesSchema,
    PdfUploadAttributes: PdfUploadAttributesSchema,
  })
  .post('/uploads', () => { throw new Error('Not implemented') }, {
    response: {
      202: UploadsModel.postBenefitsDocumentUploadResponse202,
      401: UploadsModel.postBenefitsDocumentUploadResponse401,
      403: UploadsModel.postBenefitsDocumentUploadResponse403,
      422: UploadsModel.postBenefitsDocumentUploadResponse422,
      429: UploadsModel.postBenefitsDocumentUploadResponse429,
      500: UploadsModel.postBenefitsDocumentUploadResponse500,
    },
    detail: {
      tags: ['VBA Documents'],
      summary: 'Get a location for subsequent document upload PUT request',
      operationId: 'postBenefitsDocumentUpload',
      security: [{ apikey: [] }],
    },
  })
  .post('/uploads/report', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DocumentUploadStatusGuidList',
    response: {
      200: UploadsModel.getBenefitsDocumentUploadStatusReportResponse200,
      400: t.Void(),
      401: UploadsModel.getBenefitsDocumentUploadStatusReportResponse401,
      403: UploadsModel.getBenefitsDocumentUploadStatusReportResponse403,
      422: UploadsModel.getBenefitsDocumentUploadStatusReportResponse422,
      429: UploadsModel.getBenefitsDocumentUploadStatusReportResponse429,
      500: UploadsModel.getBenefitsDocumentUploadStatusReportResponse500,
    },
    detail: {
      tags: ['VBA Documents'],
      summary: 'Get a bulk status report for a list of previous uploads',
      operationId: 'getBenefitsDocumentUploadStatusReport',
      security: [{ apikey: [] }],
    },
  })
  .post('/uploads/validate_document', () => { throw new Error('Not implemented') }, {
    response: {
      200: UploadsModel.postBenefitsDocumentUploadValidateDocumentResponse200,
      401: UploadsModel.postBenefitsDocumentUploadValidateDocumentResponse401,
      403: UploadsModel.postBenefitsDocumentUploadValidateDocumentResponse403,
      422: UploadsModel.postBenefitsDocumentUploadValidateDocumentResponse422,
      429: UploadsModel.postBenefitsDocumentUploadValidateDocumentResponse429,
      500: UploadsModel.postBenefitsDocumentUploadValidateDocumentResponse500,
    },
    detail: {
      tags: ['VBA Documents'],
      summary: 'Validate an individual document against system file requirements',
      description:
        'Using this endpoint will decrease the likelihood of errors associated with individual documents during\nthe submission process. Validations performed:\n* Document is a valid PDF (Note: `Content-Type` header value must be "application/pdf")\n* Document does not have a user password (an owner password is acceptable)\n* File size does not exceed 100 MB\n* Page size does not exceed 21" x 21"\n\nEach PDF document is sent as a direct file upload. The request body should contain nothing other than the document in\nbinary format. Binary multipart/form-data encoding is not supported. This endpoint does NOT validate metadata in JSON\nformat.\n\nThis endpoint does NOT initiate the claims intake process or submit data to that process. After using this endpoint,\nindividual PDF documents can be combined and submitted as a payload using PUT `/path`.\n\nA `200` response confirms that the individual document provided passes the system requirements.\n\nA `422` response indicates one or more problems with the document that should be resolved before submitting it in the\nfull document submission payload.\n',
      operationId: 'postBenefitsDocumentUploadValidateDocument',
    },
  })
  .get('/uploads/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UploadsModel.getBenefitsDocumentUploadStatusParams,
    response: {
      200: UploadsModel.getBenefitsDocumentUploadStatusResponse200,
      401: UploadsModel.getBenefitsDocumentUploadStatusResponse401,
      403: UploadsModel.getBenefitsDocumentUploadStatusResponse403,
      404: UploadsModel.getBenefitsDocumentUploadStatusResponse404,
      429: UploadsModel.getBenefitsDocumentUploadStatusResponse429,
      500: UploadsModel.getBenefitsDocumentUploadStatusResponse500,
    },
    detail: {
      tags: ['VBA Documents'],
      summary: 'Get status for a previous benefits document upload',
      operationId: 'getBenefitsDocumentUploadStatus',
      security: [{ apikey: [] }],
    },
  })
  .get('/uploads/:id/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: UploadsModel.getBenefitsDocumentUploadDownloadParams,
    response: {
      200: t.Void(),
      401: UploadsModel.getBenefitsDocumentUploadDownloadResponse401,
      403: UploadsModel.getBenefitsDocumentUploadDownloadResponse403,
      404: UploadsModel.getBenefitsDocumentUploadDownloadResponse404,
      429: UploadsModel.getBenefitsDocumentUploadDownloadResponse429,
      500: UploadsModel.getBenefitsDocumentUploadDownloadResponse500,
    },
    detail: {
      tags: ['VBA Documents'],
      summary: 'Download zip of "what the server sees"',
      description:
        'An endpoint that will allow you to see exactly what the server sees. We split apart all submitted docs and metadata and zip the file to make it available to you to help with debugging purposes. Files are deleted after 10 days. Only available in testing environments, not production.',
      operationId: 'getBenefitsDocumentUploadDownload',
      security: [{ apikey: [] }],
    },
  })
