import { Elysia } from 'elysia'
import { GetTokenSchema, GetTokenRequestSchema } from '../../components/schemas'
import { GettokenModel } from './model'

export const gettoken = new Elysia()
  .model({ GetToken: GetTokenSchema, GetTokenRequest: GetTokenRequestSchema })
  .post('/getToken', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GettokenModel.getTokenHeaders,
    body: 'GetTokenRequest',
    response: { 200: 'GetToken' },
    detail: {
      tags: ['Info Requests'],
      summary: 'getToken',
      description:
        'Returns information about a specific ERC20 token like name, symbol, decimal places and total supply.',
      operationId: 'getToken',
    },
  })
