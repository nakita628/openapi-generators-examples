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
import { EmotionModel } from './model'

export const emotion = new Elysia()
  .model({
    Post: PostSchema,
    PostPredicted: PostPredictedSchema,
    PostRequest: PostRequestSchema,
    Prediction: PredictionSchema,
    PredictionResults: PredictionResultsSchema,
    ValidationError: ValidationErrorSchema,
    ValidationErrors: ValidationErrorsSchema,
  })
  .post('/emotion', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: EmotionModel.emotionQuery,
    body: 'PostRequest',
    response: { 200: 'PredictionResults', 422: 'ValidationErrors' },
    detail: {
      tags: ['Text Analysis'],
      summary: 'Emotion Analysis',
      description:
        'Detect the emotions of the text.\n\nSupported Langauges: [`en`, `de`, `es`]\n\nReturned labels:\n* anger\n* joy\n* love\n* sadness\n* surprise\n* uncategorized',
      operationId: 'emotion',
    },
  })
