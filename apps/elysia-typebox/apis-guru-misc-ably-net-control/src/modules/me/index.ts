import { Elysia } from 'elysia'
import { ErrorSchema, MeSchema } from '../../components/schemas'
import { MeModel } from './model'

export const me = new Elysia()
  .model({ Error: ErrorSchema, Me: MeSchema })
  .get('/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Me', 401: 'Error', 500: 'Error' },
    detail: {
      tags: ['tokens'],
      summary: 'Get token details',
      operationId: 'getMe',
      security: [{ bearer_auth: [] }],
    },
  })
