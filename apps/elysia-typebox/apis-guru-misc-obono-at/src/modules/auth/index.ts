import { Elysia } from 'elysia'
import { AuthResultSchema } from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({ AuthResult: AuthResultSchema })
  .get('/auth', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AuthResult' },
    detail: {
      tags: ['auth'],
      description: 'Request a JWT access token using your obono username and password.',
      operationId: 'getAuth',
      security: [{ basicAuth: [] }],
    },
  })
