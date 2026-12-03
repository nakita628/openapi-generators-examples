import { Elysia } from 'elysia'
import { UsernameSchema } from '../../components/schemas'
import { ResetModel } from './model'

export const reset = new Elysia()
  .model({ Username: UsernameSchema })
  .post('/reset', ({ body }) => { throw new Error('Not implemented') }, {
    body: ResetModel.postResetBody,
    response: { 200: ResetModel.postResetResponse200, 400: ResetModel.postResetResponse400 },
    detail: {
      tags: ['Password Reset'],
      summary: 'Send reset password email',
      operationId: 'postReset',
    },
  })
