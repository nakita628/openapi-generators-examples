import { Elysia, t } from 'elysia'
import {
  CreativeSchema,
  CreativeDealIdsSchema,
  CreativesListSchema,
} from '../../components/schemas'
import { CreativesModel } from './model'

export const creatives = new Elysia()
  .model({
    Creative: CreativeSchema,
    CreativeDealIds: CreativeDealIdsSchema,
    CreativesList: CreativesListSchema,
  })
  .get('/creatives', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreativesModel.adexchangebuyerCreativesListQuery,
    response: { 200: 'CreativesList' },
    detail: {
      tags: ['creatives'],
      description:
        "Retrieves a list of the authenticated user's active creatives. A creative will be available 30-40 minutes after submission.",
      operationId: 'adexchangebuyer.creatives.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .post('/creatives', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CreativesModel.adexchangebuyerCreativesInsertQuery,
    body: 'Creative',
    response: { 200: 'Creative' },
    detail: {
      tags: ['creatives'],
      description: 'Submit a new creative.',
      operationId: 'adexchangebuyer.creatives.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/creatives/:accountId/:buyerCreativeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CreativesModel.adexchangebuyerCreativesGetParams,
    query: CreativesModel.adexchangebuyerCreativesGetQuery,
    response: { 200: 'Creative' },
    detail: {
      tags: ['creatives'],
      description:
        'Gets the status for a single creative. A creative will be available 30-40 minutes after submission.',
      operationId: 'adexchangebuyer.creatives.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .post('/creatives/:accountId/:buyerCreativeId/addDeal/:dealId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CreativesModel.adexchangebuyerCreativesAddDealParams,
    query: CreativesModel.adexchangebuyerCreativesAddDealQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['creatives'],
      description: 'Add a deal id association for the creative.',
      operationId: 'adexchangebuyer.creatives.addDeal',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/creatives/:accountId/:buyerCreativeId/listDeals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CreativesModel.adexchangebuyerCreativesListDealsParams,
    query: CreativesModel.adexchangebuyerCreativesListDealsQuery,
    response: { 200: 'CreativeDealIds' },
    detail: {
      tags: ['creatives'],
      description: 'Lists the external deal ids associated with the creative.',
      operationId: 'adexchangebuyer.creatives.listDeals',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .post('/creatives/:accountId/:buyerCreativeId/removeDeal/:dealId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CreativesModel.adexchangebuyerCreativesRemoveDealParams,
    query: CreativesModel.adexchangebuyerCreativesRemoveDealQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['creatives'],
      description: 'Remove a deal id associated with the creative.',
      operationId: 'adexchangebuyer.creatives.removeDeal',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
