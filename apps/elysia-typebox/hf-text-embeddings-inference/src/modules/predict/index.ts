import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  ErrorTypeSchema,
  PredictInputSchema,
  PredictRequestSchema,
  PredictResponseSchema,
  PredictionSchema,
  TruncationDirectionSchema,
} from '../../components/schemas'
import { PredictModel } from './model'

export const predict = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    ErrorType: ErrorTypeSchema,
    PredictInput: PredictInputSchema,
    PredictRequest: PredictRequestSchema,
    PredictResponse: PredictResponseSchema,
    Prediction: PredictionSchema,
    TruncationDirection: TruncationDirectionSchema,
  })
  .post('/predict', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PredictRequest',
    response: {
      200: 'PredictResponse',
      400: 'ErrorResponse',
      413: 'ErrorResponse',
      422: 'ErrorResponse',
      424: 'ErrorResponse',
      429: 'ErrorResponse',
    },
    detail: {
      tags: ['Text Embeddings Inference'],
      summary:
        'Get Predictions. Returns a 424 status code if the model is not a Sequence Classification model',
      operationId: 'predict',
    },
  })
