import { Elysia } from 'elysia'
import { SendEthereumSchema, SendEthereumRequestSchema } from '../../components/schemas'
import { SendethereumModel } from './model'

export const sendethereum = new Elysia()
  .model({ SendEthereum: SendEthereumSchema, SendEthereumRequest: SendEthereumRequestSchema })
  .post('/sendEthereum', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SendethereumModel.sendEthereumHeaders,
    body: 'SendEthereumRequest',
    response: { 200: 'SendEthereum' },
    detail: {
      tags: ['Transaction Requests'],
      summary: 'sendEthereum',
      description:
        'Sends ethereum from an address controlled by the account to a specified receiver address.',
      operationId: 'sendEthereum',
    },
  })
