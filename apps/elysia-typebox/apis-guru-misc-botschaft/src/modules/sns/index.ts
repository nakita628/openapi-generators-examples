import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  SnsMessageRequestSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SnsModel } from './model'

export const sns = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    SnsMessageRequest: SnsMessageRequestSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/sns', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SnsModel.sns_get_sns_getQuery,
    headers: SnsModel.sns_get_sns_getHeaders,
    response: { 200: SnsModel.sns_get_sns_getResponse200, 422: 'HTTPValidationError' },
    detail: { tags: ['sns'], summary: 'Sns Get', operationId: 'sns_get_sns_get' },
  })
  .post('/sns', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SnsModel.sns_post_sns_postHeaders,
    body: 'SnsMessageRequest',
    response: { 200: SnsModel.sns_post_sns_postResponse200, 422: 'HTTPValidationError' },
    detail: { tags: ['sns'], summary: 'Sns Post', operationId: 'sns_post_sns_post' },
  })
