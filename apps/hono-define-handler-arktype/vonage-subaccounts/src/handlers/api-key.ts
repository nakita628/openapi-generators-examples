import { Hono } from 'hono'
import {
  getApiKeyBalanceTransfersHandler,
  postApiKeyBalanceTransfersHandler,
  getApiKeyCreditTransfersHandler,
  postApiKeyCreditTransfersHandler,
  getApiKeySubaccountsHandler,
  postApiKeySubaccountsHandler,
  getApiKeySubaccountsSubaccountKeyHandler,
  patchApiKeySubaccountsSubaccountKeyHandler,
  postApiKeyTransferNumberHandler,
} from '../routes'

export const apiKeyHandler = new Hono()
  .get(
    '/:api_key/balance-transfers',
    getApiKeyBalanceTransfersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:api_key/balance-transfers',
    postApiKeyBalanceTransfersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:api_key/credit-transfers',
    getApiKeyCreditTransfersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:api_key/credit-transfers',
    postApiKeyCreditTransfersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:api_key/subaccounts',
    getApiKeySubaccountsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:api_key/subaccounts',
    postApiKeySubaccountsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:api_key/subaccounts/:subaccount_key',
    getApiKeySubaccountsSubaccountKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/:api_key/subaccounts/:subaccount_key',
    patchApiKeySubaccountsSubaccountKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:api_key/transfer-number',
    postApiKeyTransferNumberHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
