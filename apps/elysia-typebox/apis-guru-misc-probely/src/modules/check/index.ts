import { Elysia } from 'elysia'
import { EmailTokenSchema } from '../../components/schemas'
import { CheckModel } from './model'

export const check = new Elysia()
  .model({ EmailToken: EmailTokenSchema })
  .post('/check', ({ body }) => { throw new Error('Not implemented') }, {
    body: CheckModel.postCheckBody,
    response: { 200: CheckModel.postCheckResponse200, 400: CheckModel.postCheckResponse400 },
    detail: {
      tags: ['Password Reset'],
      summary: 'Check validity of password reset token',
      operationId: 'postCheck',
    },
  })
