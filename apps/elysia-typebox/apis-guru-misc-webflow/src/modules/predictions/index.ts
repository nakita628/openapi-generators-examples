import { Elysia } from 'elysia'
import {
  EmptySchema,
  ErrorSchema,
  PostPredictionsSchema,
  PredictionSchema,
  PredictionsSchema,
} from '../../components/schemas'
import { PredictionsModel } from './model'

export const predictions = new Elysia()
  .model({
    Empty: EmptySchema,
    Error: ErrorSchema,
    PostPredictions: PostPredictionsSchema,
    Prediction: PredictionSchema,
    Predictions: PredictionsSchema,
  })
  .get('/predictions', ({ query }) => { throw new Error('Not implemented') }, {
    query: PredictionsModel.getPredictionsQuery,
    response: {
      200: 'Predictions',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getPredictions',
      security: [{ OAuth2: ['api.lucidtech.ai/predictions:read'] }],
    },
  })
  .post('/predictions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PredictionsModel.postPredictionsHeaders,
    body: 'PostPredictions',
    response: {
      200: 'Prediction',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'postPredictions',
      security: [{ OAuth2: ['api.lucidtech.ai/predictions:write'] }],
    },
  })
  .options('/predictions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsPredictions' },
  })
