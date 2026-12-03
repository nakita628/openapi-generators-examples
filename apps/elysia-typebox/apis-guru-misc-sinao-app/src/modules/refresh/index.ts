import { Elysia } from 'elysia'
import { JsonWebTokenSchema } from '../../components/schemas'
import { RefreshModel } from './model'

export const refresh = new Elysia()
  .model({ JsonWebToken: JsonWebTokenSchema })
  .get('/refresh', () => { throw new Error('Not implemented') }, {
    response: { 200: 'JsonWebToken' },
    detail: {
      tags: ['Authentication'],
      summary: 'Refresh a token',
      description: 'Refresh token without relogin',
      operationId: 'auth.refresh',
      security: [{}],
    },
  })
