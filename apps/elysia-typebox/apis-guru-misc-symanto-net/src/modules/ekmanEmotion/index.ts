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
import { EkmanEmotionModel } from './model'

export const ekmanEmotion = new Elysia()
  .model({
    Post: PostSchema,
    PostPredicted: PostPredictedSchema,
    PostRequest: PostRequestSchema,
    Prediction: PredictionSchema,
    PredictionResults: PredictionResultsSchema,
    ValidationError: ValidationErrorSchema,
    ValidationErrors: ValidationErrorsSchema,
  })
  .post('/ekman-emotion', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: EkmanEmotionModel.ekmanEmotionQuery,
    body: 'PostRequest',
    response: { 200: 'PredictionResults', 422: 'ValidationErrors' },
    detail: {
      tags: ['Text Analysis'],
      summary: 'Emotion Analysis',
      description:
        'Detect the emotions of the text based on Ekman.\n\nSupported Langauges: [`en`, `de`, `es`]\n\nReturned labels:\n* anger\n* disgust\n* fear\n* joy\n* sadness\n* surprise\n* no-emotion',
      operationId: 'ekman-emotion',
    },
  })
