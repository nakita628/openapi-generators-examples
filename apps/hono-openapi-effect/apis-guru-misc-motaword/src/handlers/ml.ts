import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DeliveryPredictionPayloadSchema,
  DeliveryPredictionResponseSchema,
  ErrorSchema,
} from '../components'

export const mlHandler = new Hono().post(
  '/ml/delivery-prediction',
  describeRoute({
    description: 'Get a delivery prediction for a project',
    operationId: 'getDeliveryPrediction',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeliveryPredictionResponseSchema)),
          },
        },
        description: 'Prediction and its probability',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'MissingParameter',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'ProjectNotFound',
      },
    },
    summary: 'Get a delivery prediction for a project',
    tags: ['MachineLearning'],
  }),
  validator('json', Schema.toStandardSchemaV1(DeliveryPredictionPayloadSchema)),
  (c) => { throw new Error('Not implemented') },
)
