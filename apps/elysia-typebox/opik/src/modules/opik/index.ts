import { Elysia, t } from 'elysia'
import { ValidatedTokenSchema } from '../../components/schemas'
import { OpikModel } from './model'

export const opik = new Elysia()
  .model({ ValidatedToken: ValidatedTokenSchema })
  .post('/opik/auth-oauth', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OpikModel.validateOAuthTokenHeaders,
    response: { 200: 'ValidatedToken', 401: t.Void() },
    detail: {
      tags: ['MCP OAuth'],
      summary: 'Validate OAuth Access Token',
      description: 'Introspects a bearer access token and returns the identity it resolves to',
      operationId: 'validateOAuthToken',
    },
  })
