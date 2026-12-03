import { Hono } from 'hono'
import {
  postUserTransactionsRefreshHandler,
  postUserFinancialDataRefreshHandler,
  postUserCreateHandler,
  postUserGetHandler,
  postUserIdentityRemoveHandler,
  postUserUpdateHandler,
  postUserRemoveHandler,
  postUserProductsTerminateHandler,
  postUserTransferLimitsGetHandler,
  postUserItemsGetHandler,
  postUserItemsAssociateHandler,
  postUserItemsRemoveHandler,
  postUserThirdPartyTokenCreateHandler,
  postUserThirdPartyTokenRemoveHandler,
} from '../routes'

export const userHandler = new Hono()
  .post(
    '/user/transactions/refresh',
    postUserTransactionsRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/financial_data/refresh',
    postUserFinancialDataRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/create',
    postUserCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/get',
    postUserGetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/identity/remove',
    postUserIdentityRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/update',
    postUserUpdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/remove',
    postUserRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/products/terminate',
    postUserProductsTerminateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/transfer/limits/get',
    postUserTransferLimitsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/items/get',
    postUserItemsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/items/associate',
    postUserItemsAssociateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/items/remove',
    postUserItemsRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/third_party_token/create',
    postUserThirdPartyTokenCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/third_party_token/remove',
    postUserThirdPartyTokenRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
