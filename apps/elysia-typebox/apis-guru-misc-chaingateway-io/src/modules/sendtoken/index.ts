import { Elysia } from 'elysia'
import { SendTokenSchema, SendTokenRequestSchema } from '../../components/schemas'
import { SendtokenModel } from './model'

export const sendtoken = new Elysia()
  .model({ SendToken: SendTokenSchema, SendTokenRequest: SendTokenRequestSchema })
  .post('/sendToken', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SendtokenModel.sendTokenHeaders,
    body: 'SendTokenRequest',
    response: { 200: 'SendToken' },
    detail: {
      tags: ['Transaction Requests'],
      summary: 'sendToken',
      description:
        'Sends ERC20 tokens from an address controlled by the account to a specified receiver address. The token contract address is needed to specify the token. The use of the identifier parameter is recommend and awaits an unique string. Whenever a transaction is beeing sent, the identifier is checked and the transaction gets dropped if there is one with that identifier already.',
      operationId: 'sendToken',
    },
  })
