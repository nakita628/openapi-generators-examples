import { Elysia } from 'elysia'
import {
  DeliveryPredictionInLanguageSchema,
  DeliveryPredictionPayloadSchema,
  DeliveryPredictionResponseSchema,
  ErrorSchema,
} from '../../components/schemas'
import { MlModel } from './model'

export const ml = new Elysia()
  .model({
    DeliveryPredictionInLanguage: DeliveryPredictionInLanguageSchema,
    DeliveryPredictionPayload: DeliveryPredictionPayloadSchema,
    DeliveryPredictionResponse: DeliveryPredictionResponseSchema,
    Error: ErrorSchema,
  })
  .post('/ml/delivery-prediction', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeliveryPredictionPayload',
    response: { 200: 'DeliveryPredictionResponse', 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['MachineLearning'],
      summary: 'Get a delivery prediction for a project',
      description: 'Get a delivery prediction for a project',
      operationId: 'getDeliveryPrediction',
    },
  })
