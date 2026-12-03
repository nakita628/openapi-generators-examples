import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ClientLogDocumentResponseDtoSchema, ProblemDetailsSchema } from '../components'

export const clientLogHandler = new Hono().post(
  '/ClientLog/Document',
  describeRoute({
    tags: ['System'],
    summary: 'Upload a document.',
    operationId: 'LogFile',
    responses: {
      '200': {
        description: 'Document saved.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClientLogDocumentResponseDtoSchema)),
          },
          'application/json; profile="CamelCase"': {
            schema: resolver(Schema.toStandardSchemaV1(ClientLogDocumentResponseDtoSchema)),
          },
          'application/json; profile="PascalCase"': {
            schema: resolver(Schema.toStandardSchemaV1(ClientLogDocumentResponseDtoSchema)),
          },
        },
      },
      '401': { description: 'Unauthorized' },
      '403': {
        description: 'Event logging disabled.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          'application/json; profile="CamelCase"': {
            schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
          },
          'application/json; profile="PascalCase"': {
            schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
          },
        },
      },
      '413': {
        description: 'Upload size too large.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          'application/json; profile="CamelCase"': {
            schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
          },
          'application/json; profile="PascalCase"': {
            schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
          },
        },
      },
      '503': {
        description: 'The server is currently starting or is temporarily not available.',
        headers: {
          'Retry-After': {
            description: 'A hint for when to retry the operation in full seconds.',
            allowEmptyValue: true,
            schema: { type: 'integer', format: 'int32' },
          },
          Message: {
            description: 'A short plain-text reason why the server is not available.',
            allowEmptyValue: true,
            schema: { type: 'string', format: 'text' },
          },
        },
        content: { 'text/html': {} },
      },
    },
    security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
