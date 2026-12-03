import { Hono } from 'hono'
import {
  getAccountsAuthinfoHandler,
  postAccountsBatchHandler,
  postAccountsAccountIdCredentialsHandler,
  getAccountsAccountIdLabelsHandler,
  postAccountsAccountIdLabelsHandler,
  deleteAccountsAccountIdLabelsLabelIdHandler,
  patchAccountsAccountIdLabelsLabelIdHandler,
  getAccountsAccountIdReturncarrierHandler,
  postAccountsAccountIdReturncarrierHandler,
  deleteAccountsAccountIdReturncarrierCarrierAccountIdHandler,
  patchAccountsAccountIdReturncarrierCarrierAccountIdHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts/authinfo',
    getAccountsAuthinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/batch',
    postAccountsBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/credentials',
    postAccountsAccountIdCredentialsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/labels',
    getAccountsAccountIdLabelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/labels',
    postAccountsAccountIdLabelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:accountId/labels/:labelId',
    deleteAccountsAccountIdLabelsLabelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounts/:accountId/labels/:labelId',
    patchAccountsAccountIdLabelsLabelIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/returncarrier',
    getAccountsAccountIdReturncarrierHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/returncarrier',
    postAccountsAccountIdReturncarrierHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:accountId/returncarrier/:carrierAccountId',
    deleteAccountsAccountIdReturncarrierCarrierAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounts/:accountId/returncarrier/:carrierAccountId',
    patchAccountsAccountIdReturncarrierCarrierAccountIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
