import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RestServiceErrorSchema,
  TransferRouteRequestSchema,
  TransferRouteResponseSchema,
} from '../components'

export const transferRoutesHandler = new Hono().post(
  '/transferRoutes/calculate',
  describeRoute({
    tags: ['Transfer routes'],
    summary: 'Calculate transfer routes',
    description:
      'Returns available transfer routes based on a combination of transfer `country`, `currency`, `counterparty`, and `priorities`. Use this endpoint to find optimal transfer priorities and associated requirements before you [make a transfer](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers).',
    operationId: 'post-transferRoutes-calculate',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TransferRouteResponseSchema)),
            examples: {
              transferRoutesCalculate: {
                $ref: '#/components/examples/post-transferRoutes-calculate-transferRoutesCalculate-200',
              },
            },
          },
        },
      },
      '401': {
        description: 'Unauthorized - authentication required.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-401' } },
          },
        },
      },
      '403': {
        description: 'Forbidden - insufficient permissions to process the request.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-403' } },
          },
        },
      },
      '422': {
        description: 'Unprocessable Entity - a request validation error.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-422' } },
          },
        },
      },
      '500': {
        description: 'Internal Server Error - the server could not process the request.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-500' } },
          },
        },
      },
    },
    security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
  }),
  validator('json', Schema.toStandardSchemaV1(TransferRouteRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
