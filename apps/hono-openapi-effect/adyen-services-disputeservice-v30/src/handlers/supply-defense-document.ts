import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServiceErrorSchema,
  SupplyDefenseDocumentRequestSchema,
  SupplyDefenseDocumentResponseSchema,
} from '../components'

export const supplyDefenseDocumentHandler = new Hono().post(
  '/supplyDefenseDocument',
  describeRoute({
    tags: ['General'],
    summary: 'Supply a defense document',
    description: 'Supplies a specific dispute defense document.',
    operationId: 'post-supplyDefenseDocument',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'supply-defense-document': {
                $ref: '#/components/examples/post-supplyDefenseDocument-supply-defense-document-200',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(SupplyDefenseDocumentResponseSchema)),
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
  validator('json', Schema.toStandardSchemaV1(SupplyDefenseDocumentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
