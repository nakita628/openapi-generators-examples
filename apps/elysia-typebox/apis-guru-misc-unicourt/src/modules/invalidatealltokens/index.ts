import { Elysia } from 'elysia'
import { AccessTokenRequestSchema, ExceptionSchema, SuccessSchema } from '../../components/schemas'
import { InvalidatealltokensModel } from './model'

export const invalidatealltokens = new Elysia()
  .model({
    AccessTokenRequest: AccessTokenRequestSchema,
    Exception: ExceptionSchema,
    Success: SuccessSchema,
  })
  .put('/invalidateAllTokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccessTokenRequest',
    response: { 200: 'Success', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Authentication API'],
      summary: 'API to invalidate all access tokens.',
      description:
        'An endpoint which allows you to invalidate all existing access tokens associated with your UniCourt account.',
      operationId: 'invalidateAllTokens',
    },
  })
