import { Elysia } from 'elysia'
import { TransactionalMessageSchema } from '../../components/schemas'
import { TxModel } from './model'

export const tx = new Elysia()
  .model({ TransactionalMessage: TransactionalMessageSchema })
  .post('/tx', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransactionalMessage',
    response: { 200: TxModel.transactWithSubscriberResponse200 },
    detail: {
      tags: ['Transactional'],
      description: 'send message to a subscriber',
      operationId: 'transactWithSubscriber',
    },
  })
