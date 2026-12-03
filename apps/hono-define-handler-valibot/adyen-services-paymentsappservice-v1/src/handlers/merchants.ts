import { Hono } from 'hono'
import {
  postMerchantsMerchantIdGeneratePaymentsAppBoardingTokenHandler,
  getMerchantsMerchantIdPaymentsAppsHandler,
  postMerchantsMerchantIdPaymentsAppsInstallationIdRevokeHandler,
  postMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingTokenHandler,
  getMerchantsMerchantIdStoresStoreIdPaymentsAppsHandler,
} from '../routes'

export const merchantsHandler = new Hono()
  .post(
    '/merchants/:merchantId/generatePaymentsAppBoardingToken',
    postMerchantsMerchantIdGeneratePaymentsAppBoardingTokenHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/merchants/:merchantId/paymentsApps',
    getMerchantsMerchantIdPaymentsAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/paymentsApps/:installationId/revoke',
    postMerchantsMerchantIdPaymentsAppsInstallationIdRevokeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/stores/:storeId/generatePaymentsAppBoardingToken',
    postMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingTokenHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/merchants/:merchantId/stores/:storeId/paymentsApps',
    getMerchantsMerchantIdStoresStoreIdPaymentsAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
