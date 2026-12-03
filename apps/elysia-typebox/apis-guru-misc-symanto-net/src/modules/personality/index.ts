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
import { PersonalityModel } from './model'

export const personality = new Elysia()
  .model({
    Post: PostSchema,
    PostPredicted: PostPredictedSchema,
    PostRequest: PostRequestSchema,
    Prediction: PredictionSchema,
    PredictionResults: PredictionResultsSchema,
    ValidationError: ValidationErrorSchema,
    ValidationErrors: ValidationErrorsSchema,
  })
  .post('/personality', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: PersonalityModel.personalityQuery,
    body: 'PostRequest',
    response: { 200: 'PredictionResults', 422: 'ValidationErrors' },
    detail: {
      tags: ['Text Analysis'],
      summary: 'Personality Traits',
      description:
        'Predict the personality trait of author of any written text.\n\nSupported Languages: [`ar`, `de`, `en`, `es`, `fr`, `it`, `nl`, `pt`, `ru`, `tr`, `zh`]\n\nReturned labels:\n\n* emotional\n* rational',
      operationId: 'personality',
    },
  })
