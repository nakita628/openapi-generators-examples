import { Elysia } from 'elysia'
import {
  UserCreditCardAddResponseSchema,
  UserCreditCardDeleteResponseSchema,
  UserCreditCardUpdateResponseSchema,
  UserCreditCardsListResponseSchema,
} from '../../components/schemas'
import { CardModel } from './model'

export const card = new Elysia()
  .model({
    UserCreditCardAddResponse: UserCreditCardAddResponseSchema,
    UserCreditCardDeleteResponse: UserCreditCardDeleteResponseSchema,
    UserCreditCardUpdateResponse: UserCreditCardUpdateResponseSchema,
    UserCreditCardsListResponse: UserCreditCardsListResponseSchema,
  })
  .get('/card', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserCreditCardsListResponse', 410: CardModel.UserCreditCardsListResponse410 },
    detail: {
      tags: ['Payment'],
      summary: "List user's credit cards",
      description:
        '<p>The API endpoint /v1/card is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-cards instead. It will be removed on 2026-09-22.</p>',
      operationId: 'UserCreditCardsList',
      security: [{ tokenAuth: [], oauth2: ['payments:read'] }],
    },
  })
  .post('/card', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserCreditCardAddResponse', 410: CardModel.UserCreditCardAddResponse410 },
    detail: {
      tags: ['Payment'],
      summary: 'Add credit card for user',
      description:
        '<p>The API endpoint /v1/card is deprecated and will be removed on 2026-03-11.</p>',
      operationId: 'UserCreditCardAdd',
      security: [{ tokenAuth: [], oauth2: ['payments:write'] }],
    },
  })
  .put('/card/:card_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardModel.UserCreditCardUpdateParams,
    response: {
      200: 'UserCreditCardUpdateResponse',
      410: CardModel.UserCreditCardUpdateResponse410,
    },
    detail: {
      tags: ['Payment'],
      summary: "Update user's credit card",
      description:
        '<p>The API endpoint /v1/card/{card_id} is deprecated and will be removed on 2026-03-11.</p>',
      operationId: 'UserCreditCardUpdate',
      security: [{ tokenAuth: [], oauth2: ['payments:read'] }],
    },
  })
  .delete('/card/:card_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardModel.UserCreditCardDeleteParams,
    response: {
      200: 'UserCreditCardDeleteResponse',
      410: CardModel.UserCreditCardDeleteResponse410,
    },
    detail: {
      tags: ['Payment'],
      summary: "Delete user's credit card",
      description:
        '<p>The API endpoint /v1/card/{card_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-card/{payment_method_id} instead. It will be removed on 2026-09-22.</p>',
      operationId: 'UserCreditCardDelete',
      security: [{ tokenAuth: [], oauth2: ['payments:write'] }],
    },
  })
