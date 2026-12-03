import { Elysia } from 'elysia'
import { BillingInfoSchema, BillingInfoListSchema, BudgetSchema } from '../../components/schemas'
import { BillinginfoModel } from './model'

export const billinginfo = new Elysia()
  .model({
    BillingInfo: BillingInfoSchema,
    BillingInfoList: BillingInfoListSchema,
    Budget: BudgetSchema,
  })
  .get('/billinginfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: BillinginfoModel.adexchangebuyerBillingInfoListQuery,
    response: { 200: 'BillingInfoList' },
    detail: {
      tags: ['billingInfo'],
      description:
        'Retrieves a list of billing information for all accounts of the authenticated user.',
      operationId: 'adexchangebuyer.billingInfo.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/billinginfo/:accountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillinginfoModel.adexchangebuyerBillingInfoGetParams,
    query: BillinginfoModel.adexchangebuyerBillingInfoGetQuery,
    response: { 200: 'BillingInfo' },
    detail: {
      tags: ['billingInfo'],
      description: 'Returns the billing information for one account specified by account ID.',
      operationId: 'adexchangebuyer.billingInfo.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/billinginfo/:accountId/:billingId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillinginfoModel.adexchangebuyerBudgetGetParams,
    query: BillinginfoModel.adexchangebuyerBudgetGetQuery,
    response: { 200: 'Budget' },
    detail: {
      tags: ['budget'],
      description:
        'Returns the budget information for the adgroup specified by the accountId and billingId.',
      operationId: 'adexchangebuyer.budget.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .put('/billinginfo/:accountId/:billingId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BillinginfoModel.adexchangebuyerBudgetUpdateParams,
    query: BillinginfoModel.adexchangebuyerBudgetUpdateQuery,
    body: 'Budget',
    response: { 200: 'Budget' },
    detail: {
      tags: ['budget'],
      description:
        'Updates the budget amount for the budget of the adgroup specified by the accountId and billingId, with the budget amount in the request.',
      operationId: 'adexchangebuyer.budget.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .patch('/billinginfo/:accountId/:billingId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BillinginfoModel.adexchangebuyerBudgetPatchParams,
    query: BillinginfoModel.adexchangebuyerBudgetPatchQuery,
    body: 'Budget',
    response: { 200: 'Budget' },
    detail: {
      tags: ['budget'],
      description:
        'Updates the budget amount for the budget of the adgroup specified by the accountId and billingId, with the budget amount in the request. This method supports patch semantics.',
      operationId: 'adexchangebuyer.budget.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
