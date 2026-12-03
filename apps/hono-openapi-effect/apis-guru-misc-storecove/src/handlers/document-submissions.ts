import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DocumentSubmissionResultSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorModelSchema))),
            },
          },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Submit a new document.',
      tags: ['DocumentSubmissions'],
    }),
    validator('json', Schema.toStandardSchemaV1(DocumentSubmissionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document_submissions/:guid/evidence/:evidence_type',
    describeRoute({
      description: 'Get evidence for a DocumentSubmission by GUID with corresponding status',
      operationId: 'show_document_submission_evidence',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DocumentSubmissionEvidenceSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get DocumentSubmission Evidence',
      tags: ['DocumentSubmissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guid: Schema.String.check(Schema.isUUID()),
          evidence_type: Schema.Literals(['sending', 'clearing']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('sending')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
