import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AssignTerminalsRequestSchema,
  AssignTerminalsResponseSchema,
  ServiceErrorSchema,
} from '../components'

export const assignTerminalsHandler = new Hono().post(
  '/assignTerminals',
  describeRoute({
    tags: ['General'],
    summary: 'Assign terminals',
    description:
      'Assigns one or more payment terminals to a merchant account or a store. You can also use this endpoint to reassign terminals between merchant accounts or stores, and to unassign a terminal and return it to company inventory.\n\n>From January 1, 2025 POS Terminal Management API is deprecated and support stops on April 1, 2025. To automate the management of your terminal fleet, use our [Management API](https://docs.adyen.com/api-explorer/Management/latest/overview).',
    deprecated: true,
    operationId: 'post-assignTerminals',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              assignTerminalCompany: {
                $ref: '#/components/examples/post-assignTerminals-assignTerminalCompany-200',
              },
              assignTerminalMerchant: {
                $ref: '#/components/examples/post-assignTerminals-assignTerminalMerchant-200',
              },
              assignTerminalStore: {
                $ref: '#/components/examples/post-assignTerminals-assignTerminalStore-200',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(AssignTerminalsResponseSchema)),
          },
        },
        description: 'OK - the request has succeeded.',
      },
      '400': {
        content: {
          'application/json': {
            examples: { generic: { $ref: '#/components/examples/generic-400' } },
            schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)),
          },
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
          'application/json': {
            examples: { generic: { $ref: '#/components/examples/generic-403' } },
            schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)),
          },
        },
        description: 'Forbidden - insufficient permissions to process the request.',
      },
      '422': {
        content: {
          'application/json': {
            examples: { generic: { $ref: '#/components/examples/generic-422' } },
            schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)),
          },
        },
        description: 'Unprocessable Entity - a request validation error.',
      },
      '500': {
        content: {
          'application/json': {
            examples: { generic: { $ref: '#/components/examples/generic-500' } },
            schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)),
          },
        },
        description: 'Internal Server Error - the server could not process the request.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(AssignTerminalsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
