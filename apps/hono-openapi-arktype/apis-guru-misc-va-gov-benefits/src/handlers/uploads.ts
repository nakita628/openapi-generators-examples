import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DocumentUploadPathSchema,
  DocumentUploadStatusSchema,
  DocumentUploadStatusGuidListSchema,
  DocumentUploadStatusReportSchema,
  DocumentValidationErrorModelSchema,
  ErrorModelSchema,
} from '../components'

export const uploadsHandler = new Hono()
  .post(
    '/uploads',
    describeRoute({
      operationId: 'postBenefitsDocumentUpload',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({ data: DocumentUploadPathSchema })) },
          },
          description: 'Accepted. Location generated',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'Message?': type('string').describe('Error detail'), data: 'unknown' }),
              ),
            },
          },
          description: 'Unauthorized request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'Message?': type('string').describe('Error detail'), data: 'unknown' }),
              ),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(type({ errors: type(ErrorModelSchema).array() })),
            },
          },
          description: 'Unprocessable Entity',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'Message?': type('string').describe('message'), data: 'unknown' }),
              ),
            },
          },
          description: 'Too many requests',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': type('string').describe(
                    'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                  ),
                  'detail?': type('string').describe(
                    'Human readable error detail. Only present if status = "error"',
                  ),
                  'status?': type('string').describe(
                    'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                  ),
                  'title?': type('string').describe('Human readable title description.'),
                  data: 'unknown',
                }),
              ),
            },
          },
          description: 'Internal server error',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Get a location for subsequent document upload PUT request',
      tags: ['VBA Documents'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/report',
    describeRoute({
      operationId: 'getBenefitsDocumentUploadStatusReport',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ data: DocumentUploadStatusReportSchema })),
            },
          },
          description: 'Upload status report retrieved successfully',
        },
        '400': { description: 'Bad Request - invalid or missing list of guids' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'Message?': type('string').describe('Error detail'), data: 'unknown' }),
              ),
            },
          },
          description: 'Unauthorized request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'Message?': type('string').describe('Error detail'), data: 'unknown' }),
              ),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(type({ errors: type(ErrorModelSchema).array() })),
            },
          },
          description: 'Unprocessable Entity',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'Message?': type('string').describe('message'), data: 'unknown' }),
              ),
            },
          },
          description: 'Too many requests',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': type('string').describe(
                    'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                  ),
                  'detail?': type('string').describe(
                    'Human readable error detail. Only present if status = "error"',
                  ),
                  'status?': type('string').describe(
                    'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                  ),
                  'title?': type('string').describe('Human readable title description.'),
                  data: 'unknown',
                }),
              ),
            },
          },
          description: 'Internal server error',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Get a bulk status report for a list of previous uploads',
      tags: ['VBA Documents'],
    }),
    validator('json', DocumentUploadStatusGuidListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/validate_document',
    describeRoute({
      description:
        'Using this endpoint will decrease the likelihood of errors associated with individual documents during\nthe submission process. Validations performed:\n* Document is a valid PDF (Note: `Content-Type` header value must be "application/pdf")\n* Document does not have a user password (an owner password is acceptable)\n* File size does not exceed 100 MB\n* Page size does not exceed 21" x 21"\n\nEach PDF document is sent as a direct file upload. The request body should contain nothing other than the document in\nbinary format. Binary multipart/form-data encoding is not supported. This endpoint does NOT validate metadata in JSON\nformat.\n\nThis endpoint does NOT initiate the claims intake process or submit data to that process. After using this endpoint,\nindividual PDF documents can be combined and submitted as a payload using PUT `/path`.\n\nA `200` response confirms that the individual document provided passes the system requirements.\n\nA `422` response indicates one or more problems with the document that should be resolved before submitting it in the\nfull document submission payload.\n',
      operationId: 'postBenefitsDocumentUploadValidateDocument',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type({
                    'attributes?': type({ 'status?': 'string' }),
                    'type?': type('string').describe('schema type'),
                  }),
                }),
              ),
            },
          },
          description: 'Document passed system requirements',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'Message?': type('string').describe('Error detail'), data: 'unknown' }),
              ),
            },
          },
          description: 'Unauthorized request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'Message?': type('string').describe('Error detail'), data: 'unknown' }),
              ),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(type({ errors: type(DocumentValidationErrorModelSchema).array() })),
            },
          },
          description: 'Document did NOT pass system requirements',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'Message?': type('string').describe('message'), data: 'unknown' }),
              ),
            },
          },
          description: 'Too many requests',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': type('string').describe(
                    'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                  ),
                  'detail?': type('string').describe(
                    'Human readable error detail. Only present if status = "error"',
                  ),
                  'status?': type('string').describe(
                    'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                  ),
                  'title?': type('string').describe('Human readable title description.'),
                  data: 'unknown',
                }),
              ),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Validate an individual document against system file requirements',
      tags: ['VBA Documents'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/uploads/:id',
    describeRoute({
      operationId: 'getBenefitsDocumentUploadStatus',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ data: DocumentUploadStatusSchema })) },
          },
          description: 'Upload status retrieved successfully',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'Message?': type('string').describe('Error detail'), data: 'unknown' }),
              ),
            },
          },
          description: 'Unauthorized request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'Message?': type('string').describe('Error detail'), data: 'unknown' }),
              ),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': type('string').describe(
                    'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                  ),
                  'detail?': type('string').describe(
                    'Human readable error detail. Only present if status = "error"',
                  ),
                  'status?': type('string').describe(
                    'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                  ),
                  'title?': type('string').describe('Human readable title description.'),
                  data: 'unknown',
                }),
              ),
            },
          },
          description: 'Not found',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'Message?': type('string').describe('message'), data: 'unknown' }),
              ),
            },
          },
          description: 'Too many requests',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': type('string').describe(
                    'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                  ),
                  'detail?': type('string').describe(
                    'Human readable error detail. Only present if status = "error"',
                  ),
                  'status?': type('string').describe(
                    'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                  ),
                  'title?': type('string').describe('Human readable title description.'),
                  data: 'unknown',
                }),
              ),
            },
          },
          description: 'Internal server error',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Get status for a previous benefits document upload',
      tags: ['VBA Documents'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/uploads/:id/download',
    describeRoute({
      description:
        'An endpoint that will allow you to see exactly what the server sees. We split apart all submitted docs and metadata and zip the file to make it available to you to help with debugging purposes. Files are deleted after 10 days. Only available in testing environments, not production.',
      operationId: 'getBenefitsDocumentUploadDownload',
      responses: {
        '200': {
          content: { 'application/zip': { schema: resolver(type('File')) } },
          description: 'Zip file with the contents of your payload as parsed by our server',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'Message?': type('string').describe('Error detail'), data: 'unknown' }),
              ),
            },
          },
          description: 'Unauthorized request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'Message?': type('string').describe('Error detail'), data: 'unknown' }),
              ),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': type('string').describe(
                    'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                  ),
                  'detail?': type('string').describe(
                    'Human readable error detail. Only present if status = "error"',
                  ),
                  'status?': type('string').describe(
                    'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                  ),
                  'title?': type('string').describe('Human readable title description.'),
                  data: 'unknown',
                }),
              ),
            },
          },
          description: 'Not found',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'Message?': type('string').describe('message'), data: 'unknown' }),
              ),
            },
          },
          description: 'Too many requests',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': type('string').describe(
                    'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                  ),
                  'detail?': type('string').describe(
                    'Human readable error detail. Only present if status = "error"',
                  ),
                  'status?': type('string').describe(
                    'Unambiguous status code. Only present if status = "error"\n\n* `DOC101` - Invalid multipart payload provided - not a multipart, or missing one or more required parts.\n* `DOC102` - Invalid metadata - not parseable as JSON, incorrect fields, etc.\n* `DOC103` - Invalid content - not parseable as PDF. Detail field will indicate which document or attachment part was affected.\n* `DOC104` - Upload rejected by upstream system. Processing failed and upload must be resubmitted. Detail field will indicate nature of rejection.\n* `DOC105` - Invalid or unknown id\n* `DOC106` - File size limit exceeded. Each document may be a maximum of 100MB.\n* `DOC107` - Empty payload.\n* `DOC108` - Maximum dimensions exceeded. Height and width must be less than 21 in x 21 in.\n* `DOC201` - Upload server error.\n* `DOC202` - Error during processing by upstream system. Processing failed and upload must be resubmitted. Detail field will provide additional details where available.\n',
                  ),
                  'title?': type('string').describe('Human readable title description.'),
                  data: 'unknown',
                }),
              ),
            },
          },
          description: 'Internal server error',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Download zip of "what the server sees"',
      tags: ['VBA Documents'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
