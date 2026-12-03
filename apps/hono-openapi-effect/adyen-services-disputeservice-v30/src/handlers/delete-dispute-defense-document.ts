import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DeleteDefenseDocumentRequestSchema,
  DeleteDefenseDocumentResponseSchema,
  ServiceErrorSchema,
} from '../components'

export const deleteDisputeDefenseDocumentHandler = new Hono().post(
  '/deleteDisputeDefenseDocument',
  describeRoute({
    tags: ['General'],
    summary: 'Delete a defense document',
    description: 'Deletes a specific dispute defense document that was supplied earlier.',
    operationId: 'post-deleteDisputeDefenseDocument',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'delete-dispute-defense-document': {
                $ref: '#/components/examples/post-deleteDisputeDefenseDocument-delete-dispute-defense-document-200',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(DeleteDefenseDocumentResponseSchema)),
          },
        },
        description: 'OK - the request has succeeded.',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Bad Request - a problem reading or understanding the request.',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unauthorized - authentication required.',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Forbidden - insufficient permissions to process the request.',
      },
      '422': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unprocessable Entity - a request validation error.',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Internal Server Error - the server could not process the request.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(DeleteDefenseDocumentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
