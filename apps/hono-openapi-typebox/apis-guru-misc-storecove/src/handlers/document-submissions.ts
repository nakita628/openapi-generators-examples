import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DocumentSubmissionSchema,
  DocumentSubmissionEvidenceSchema,
  DocumentSubmissionResultSchema,
  ErrorModelSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(DocumentSubmissionResultSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ErrorModelSchema))),
            },
          },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Submit a new document.',
      tags: ['DocumentSubmissions'],
    }),
    validator('json', toStandardSchemaV1(DocumentSubmissionSchema)),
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
              schema: resolver(toStandardSchemaV1(DocumentSubmissionEvidenceSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          guid: Type.String({ format: 'uuid' }),
          evidence_type: Type.Optional(
            Type.Union([Type.Literal('sending'), Type.Literal('clearing')], { default: 'sending' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
