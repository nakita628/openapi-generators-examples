import { Elysia } from 'elysia'
import { InvalidTokenSchema, KeyFailureSchema, SigninSchema } from '../../components/schemas'
import { SigninsModel } from './model'

export const signins = new Elysia()
  .model({ InvalidToken: InvalidTokenSchema, KeyFailure: KeyFailureSchema, Signin: SigninSchema })
  .get('/signins', ({ query }) => { throw new Error('Not implemented') }, {
    query: SigninsModel.getSigninsQuery,
    response: { 200: SigninsModel.getSigninsResponse200, 401: 'InvalidToken', 503: 'KeyFailure' },
    detail: {
      tags: ['Attendees signins'],
      summary: 'Get signin info',
      description: 'Returns a list of signin objects sorted by signin ID descending.',
      operationId: 'getSignins',
    },
  })
