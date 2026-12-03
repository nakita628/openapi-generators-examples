import { Elysia, t } from 'elysia'
import { CommercialCreditCardsModel } from './model'

export const commercialCreditCards = new Elysia()
  .get('/commercial-credit-cards', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: CommercialCreditCardsModel.getCommercialCreditCardsHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      408: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['CCC'],
      description: 'Gets a list of all `Commerical Credit Card` objects.',
      operationId: 'getCommercialCreditCards',
    },
  })
  .head('/commercial-credit-cards', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: CommercialCreditCardsModel.headCommercialCreditCardsHeaders,
    response: { default: t.Void() },
    detail: {
      tags: ['CCC'],
      description: 'Gets header information on the current set of `Commerical Credit Card` data',
      operationId: 'headCommercialCreditCards',
    },
  })
