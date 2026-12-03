import { Elysia } from 'elysia'
import { JwksResponseSchema } from '../../components/schemas'
import { WellKnownModel } from './model'

export const wellKnown = new Elysia()
  .model({ JwksResponse: JwksResponseSchema })
  .get('/.well-known/jwks.json', () => { throw new Error('Not implemented') }, {
    response: { 200: 'JwksResponse' },
    detail: {
      tags: ['setting'],
      summary: 'get JWKS for Vault JWT authentication',
      operationId: 'getJwks',
    },
  })
