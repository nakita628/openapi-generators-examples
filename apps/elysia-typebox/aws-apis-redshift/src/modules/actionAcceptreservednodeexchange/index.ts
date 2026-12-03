import { Elysia, t } from 'elysia'
import { ActionAcceptreservednodeexchangeModel } from './model'

export const actionAcceptreservednodeexchange = new Elysia()
  .get('/#Action=AcceptReservedNodeExchange', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAcceptreservednodeexchangeModel.GET_AcceptReservedNodeExchangeQuery,
    headers: ActionAcceptreservednodeexchangeModel.GET_AcceptReservedNodeExchangeHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Exchanges a DC1 Reserved Node for a DC2 Reserved Node with no changes to the configuration (term, payment type, or number of nodes) and no additional costs. ',
      operationId: 'GET_AcceptReservedNodeExchange',
    },
  })
  .post('/#Action=AcceptReservedNodeExchange', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAcceptreservednodeexchangeModel.POST_AcceptReservedNodeExchangeQuery,
    headers: ActionAcceptreservednodeexchangeModel.POST_AcceptReservedNodeExchangeHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Exchanges a DC1 Reserved Node for a DC2 Reserved Node with no changes to the configuration (term, payment type, or number of nodes) and no additional costs. ',
      operationId: 'POST_AcceptReservedNodeExchange',
    },
  })
