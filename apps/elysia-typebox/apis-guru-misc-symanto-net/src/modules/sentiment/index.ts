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
import { SentimentModel } from './model'

export const sentiment = new Elysia()
  .model({
    Post: PostSchema,
    PostPredicted: PostPredictedSchema,
    PostRequest: PostRequestSchema,
    Prediction: PredictionSchema,
    PredictionResults: PredictionResultsSchema,
    ValidationError: ValidationErrorSchema,
    ValidationErrors: ValidationErrorsSchema,
  })
  .post('/sentiment', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SentimentModel.sentimentQuery,
    body: 'PostRequest',
    response: { 200: 'PredictionResults', 422: 'ValidationErrors' },
    detail: {
      tags: ['Text Analysis'],
      summary: 'Sentiment Analysis',
      description:
        'Evaluate the overall tonality of the text.\n\nSupported Languages: [`en`, `de`, `es`]\n\nReturned labels:\n* positive\n* negative',
      operationId: 'sentiment',
    },
  })
