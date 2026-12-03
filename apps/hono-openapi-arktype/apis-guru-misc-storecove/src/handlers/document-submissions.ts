import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DocumentSubmissionSchema,
  DocumentSubmissionEvidenceSchema,
  DocumentSubmissionResultSchema,
  ErrorModelSchema,
} from '../components'

export const documentSubmissionsHandler = new Hono()
  .post(
    '/document_submissions',
    describeRoute({
      description:
        'Submit a document for delivery. This endpoint will replaces the /invoice_submissions endpoint which will soon be deprecated.',
      operationId: 'create_document_submission',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DocumentSubmissionResultSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': {
          content: { 'application/json': { schema: resolver(type(ErrorModelSchema).array()) } },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Submit a new document.',
      tags: ['DocumentSubmissions'],
    }),
    validator('json', DocumentSubmissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document_submissions/:guid/evidence/:evidence_type',
    describeRoute({
      description: 'Get evidence for a DocumentSubmission by GUID with corresponding status',
      operationId: 'show_document_submission_evidence',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DocumentSubmissionEvidenceSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get DocumentSubmission Evidence',
      tags: ['DocumentSubmissions'],
    }),
    validator('param', type({ guid: 'string.uuid', evidence_type: "'sending' | 'clearing'" })),
    (c) => { throw new Error('Not implemented') },
  )
