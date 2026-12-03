import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CostEstimateRequestSchema,
  CostEstimateResponseSchema,
  ServiceErrorSchema,
} from '../components'

export const getCostEstimateHandler = new Hono().post(
  '/getCostEstimate',
  describeRoute({
    tags: ['General'],
    summary: 'Get a fees cost estimate',
    description:
      '>This API is available only for merchants operating in Australia, the EU, and the UK.\n\nUse the Adyen Cost Estimation API to pre-calculate interchange and scheme fee costs. Knowing these costs prior actual payment authorisation gives you an opportunity to charge those costs to the cardholder, if necessary.\n\nTo retrieve this information, make the call to the `/getCostEstimate` endpoint. The response to this call contains the amount of the interchange and scheme fees charged by the network for this transaction, and also which surcharging policy is possible (based on current regulations).\n\n> Since not all information is known in advance (for example, if the cardholder will successfully authenticate via 3D Secure or if you also plan to provide additional Level 2/3 data), the returned amounts are based on a set of assumption criteria you define in the `assumptions` parameter.',
    operationId: 'post-getCostEstimate',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CostEstimateResponseSchema)),
            examples: {
              getCostEstimate: {
                $ref: '#/components/examples/post-getCostEstimate-getCostEstimate-200',
              },
              getCostEstimateEncryptedCard: {
                $ref: '#/components/examples/post-getCostEstimate-getCostEstimateEncryptedCard-200',
              },
              getCostEstimateMinimal: {
                $ref: '#/components/examples/post-getCostEstimate-getCostEstimateMinimal-200',
              },
              getCostEstimateMinimal3DS: {
                $ref: '#/components/examples/post-getCostEstimate-getCostEstimateMinimal3DS-200',
              },
            },
          },
        },
      },
      '400': {
        description: 'Bad Request - a problem reading or understanding the request.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-400' } },
          },
        },
      },
      '401': {
        description: 'Unauthorized - authentication required.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
      },
      '403': {
        description: 'Forbidden - insufficient permissions to process the request.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
      },
      '422': {
        description: 'Unprocessable Entity - a request validation error.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
      },
      '500': {
        description: 'Internal Server Error - the server could not process the request.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
      },
    },
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
  }),
  validator('json', Schema.toStandardSchemaV1(CostEstimateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
