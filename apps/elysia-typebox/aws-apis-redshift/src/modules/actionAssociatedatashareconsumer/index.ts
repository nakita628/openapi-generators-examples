import { Elysia, t } from 'elysia'
import { ActionAssociatedatashareconsumerModel } from './model'

export const actionAssociatedatashareconsumer = new Elysia()
  .get('/#Action=AssociateDataShareConsumer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociatedatashareconsumerModel.GET_AssociateDataShareConsumerQuery,
    headers: ActionAssociatedatashareconsumerModel.GET_AssociateDataShareConsumerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'From a datashare consumer account, associates a datashare with the account (AssociateEntireAccount) or the specified namespace (ConsumerArn). If you make this association, the consumer can consume the datashare.',
      operationId: 'GET_AssociateDataShareConsumer',
    },
  })
  .post('/#Action=AssociateDataShareConsumer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociatedatashareconsumerModel.POST_AssociateDataShareConsumerQuery,
    headers: ActionAssociatedatashareconsumerModel.POST_AssociateDataShareConsumerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'From a datashare consumer account, associates a datashare with the account (AssociateEntireAccount) or the specified namespace (ConsumerArn). If you make this association, the consumer can consume the datashare.',
      operationId: 'POST_AssociateDataShareConsumer',
    },
  })
