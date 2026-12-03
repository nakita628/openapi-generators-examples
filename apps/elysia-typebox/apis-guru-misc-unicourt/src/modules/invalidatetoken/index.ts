import { Elysia } from 'elysia'
import {
  ExceptionSchema,
  InvalidateAccessTokenRequestSchema,
  SuccessSchema,
} from '../../components/schemas'
import { InvalidatetokenModel } from './model'

export const invalidatetoken = new Elysia()
  .model({
    Exception: ExceptionSchema,
    InvalidateAccessTokenRequest: InvalidateAccessTokenRequestSchema,
    Success: SuccessSchema,
  })
  .put('/invalidateToken', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InvalidateAccessTokenRequest',
    response: { 200: 'Success', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Authentication API'],
      summary: 'API to invalidate the access token.',
      description: 'An endpoint which allows you to invalidate a given access token.',
      operationId: 'invalidateToken',
    },
  })
