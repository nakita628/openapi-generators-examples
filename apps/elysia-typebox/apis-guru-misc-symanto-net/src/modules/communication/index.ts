import { Elysia } from 'elysia'
import {
  PostSchema,
  PostPredictedSchema,
  PostRequestSchema,
  PredictionSchema,
  PredictionResultsSchema,
  ValidationErrorSchema,
  ValidationErrorsSchema,
} from '../../components/schemas'
import { CommunicationModel } from './model'

export const communication = new Elysia()
  .model({
    Post: PostSchema,
    PostPredicted: PostPredictedSchema,
    PostRequest: PostRequestSchema,
    Prediction: PredictionSchema,
    PredictionResults: PredictionResultsSchema,
    ValidationError: ValidationErrorSchema,
    ValidationErrors: ValidationErrorsSchema,
  })
  .post('/communication', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CommunicationModel.communicationQuery,
    body: 'PostRequest',
    response: { 200: 'PredictionResults', 422: 'ValidationErrors' },
    detail: {
      tags: ['Text Analysis'],
      summary: 'Communication & Tonality',
      description:
        'Identify the purpose and writing style of a written text.\n\nSupported Languages: [`ar`, `de`, `en`, `es`, `fr`, `it`, `nl`, `pt`, `ru`, `tr`, `zh`]\n\nReturned labels:\n* action-seeking\n* fact-oriented\n* information-seeking\n* self-revealing',
      operationId: 'communication',
    },
  })
