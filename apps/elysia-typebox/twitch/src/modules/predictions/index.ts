import { Elysia, t } from 'elysia'
import {
  CreatePredictionBodySchema,
  CreatePredictionResponseSchema,
  EndPredictionBodySchema,
  EndPredictionResponseSchema,
  GetPredictionsResponseSchema,
  PredictionSchema,
  PredictionOutcomeSchema,
} from '../../components/schemas'
import { PredictionsModel } from './model'

export const predictions = new Elysia()
  .model({
    CreatePredictionBody: CreatePredictionBodySchema,
    CreatePredictionResponse: CreatePredictionResponseSchema,
    EndPredictionBody: EndPredictionBodySchema,
    EndPredictionResponse: EndPredictionResponseSchema,
    GetPredictionsResponse: GetPredictionsResponseSchema,
    Prediction: PredictionSchema,
    PredictionOutcome: PredictionOutcomeSchema,
  })
  .get('/predictions', ({ query }) => { throw new Error('Not implemented') }, {
    query: PredictionsModel.getPredictionsQuery,
    response: { 200: 'GetPredictionsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Predictions'],
      summary: 'Gets a list of Channel Points Predictions that the broadcaster created.',
      description:
        'Gets a list of Channel Points Predictions that the broadcaster created.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:predictions** or **channel:manage:predictions** scope.',
      operationId: 'get-predictions',
      security: [{ twitch_auth: ['channel:read:predictions', 'channel:manage:predictions'] }],
    },
  })
  .post('/predictions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePredictionBody',
    response: { 200: 'CreatePredictionResponse', 400: t.Void(), 401: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Predictions'],
      summary: 'Create a Channel Points Prediction.',
      description:
        'Creates a Channel Points Prediction.\n\nWith a Channel Points Prediction, the broadcaster poses a question and viewers try to predict the outcome. The prediction runs as soon as it’s created. The broadcaster may run only one prediction at a time.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:predictions** scope.',
      operationId: 'create-prediction',
      security: [{ twitch_auth: ['channel:manage:predictions'] }],
    },
  })
  .patch('/predictions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EndPredictionBody',
    response: { 200: 'EndPredictionResponse', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Predictions'],
      summary: 'Locks, resolves, or cancels a Channel Points Prediction.',
      description:
        'Locks, resolves, or cancels a Channel Points Prediction.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:predictions** scope.',
      operationId: 'end-prediction',
      security: [{ twitch_auth: ['channel:manage:predictions'] }],
    },
  })
