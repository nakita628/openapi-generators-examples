import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  GetStoresUnderAccountRequestSchema,
  GetStoresUnderAccountResponseSchema,
  ServiceErrorSchema,
} from '../components'

export const getStoresUnderAccountHandler = new Hono().post(
  '/getStoresUnderAccount',
  describeRoute({
    tags: ['General'],
    summary: 'Get the stores of an account',
    description:
      'Returns a list of stores associated with a company account or a merchant account, including the status of each store.\n\n>From January 1, 2025 POS Terminal Management API is deprecated and support stops on April 1, 2025. To automate the management of your terminal fleet, use our [Management API](https://docs.adyen.com/api-explorer/Management/latest/overview).',
    deprecated: true,
    operationId: 'post-getStoresUnderAccount',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              getStoresCompany: {
                $ref: '#/components/examples/post-getStoresUnderAccount-getStoresCompany-200',
              },
              getStoresMerchant: {
                $ref: '#/components/examples/post-getStoresUnderAccount-getStoresMerchant-200',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(GetStoresUnderAccountResponseSchema)),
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
  validator('json', Schema.toStandardSchemaV1(GetStoresUnderAccountRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
