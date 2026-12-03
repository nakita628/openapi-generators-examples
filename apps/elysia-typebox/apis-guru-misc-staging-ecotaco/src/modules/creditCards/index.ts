import { Elysia, t } from 'elysia'
import { CreditCardsModel } from './model'

export const creditCards = new Elysia()
  .get('/credit_cards', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: CreditCardsModel.ListAllCreditCardsForTheCurrentUserHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['CreditCards'],
      summary: 'List all CreditCards for the current User',
      operationId: 'List all CreditCards for the current User',
    },
  })
  .get('/credit_cards/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CreditCardsModel.GetACreditCardParams,
    response: { 200: t.Void() },
    detail: { tags: ['CreditCards'], summary: 'Get a CreditCard', operationId: 'Get a CreditCard' },
  })
