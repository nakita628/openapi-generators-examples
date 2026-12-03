import { Elysia, t } from 'elysia'
import { ActionDisassociatedatashareconsumerModel } from './model'

export const actionDisassociatedatashareconsumer = new Elysia()
  .get('/#Action=DisassociateDataShareConsumer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociatedatashareconsumerModel.GET_DisassociateDataShareConsumerQuery,
    headers: ActionDisassociatedatashareconsumerModel.GET_DisassociateDataShareConsumerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'From a datashare consumer account, remove association for the specified datashare. ',
      operationId: 'GET_DisassociateDataShareConsumer',
    },
  })
  .post('/#Action=DisassociateDataShareConsumer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociatedatashareconsumerModel.POST_DisassociateDataShareConsumerQuery,
    headers: ActionDisassociatedatashareconsumerModel.POST_DisassociateDataShareConsumerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'From a datashare consumer account, remove association for the specified datashare. ',
      operationId: 'POST_DisassociateDataShareConsumer',
    },
  })
