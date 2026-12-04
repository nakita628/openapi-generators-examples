import { Hono } from 'hono'
import {
  getApiV2AccountsPremiumIdTransactionsIndexHandler,
  getApiV2AccountsIdIndexHandler,
  getApiV2AccountsIdBalancesIndexHandler,
  getApiV2AccountsIdDetailsIndexHandler,
  getApiV2AccountsIdTransactionsIndexHandler,
  getApiV2AgreementsEnduserIndexHandler,
  postApiV2AgreementsEnduserIndexHandler,
  getApiV2AgreementsEnduserIdIndexHandler,
  deleteApiV2AgreementsEnduserIdIndexHandler,
  putApiV2AgreementsEnduserIdAcceptIndexHandler,
  getApiV2InstitutionsIndexHandler,
  getApiV2InstitutionsIdIndexHandler,
  getApiV2PaymentsIndexHandler,
  postApiV2PaymentsIndexHandler,
  getApiV2PaymentsAccountIndexHandler,
  getApiV2PaymentsCreditorsIndexHandler,
  postApiV2PaymentsCreditorsIndexHandler,
  getApiV2PaymentsCreditorsIdIndexHandler,
  deleteApiV2PaymentsCreditorsIdIndexHandler,
  getApiV2PaymentsFieldsInstitutionIdIndexHandler,
  getApiV2PaymentsIdIndexHandler,
  deleteApiV2PaymentsIdIndexHandler,
  getApiV2RequisitionsIndexHandler,
  postApiV2RequisitionsIndexHandler,
  getApiV2RequisitionsIdIndexHandler,
  deleteApiV2RequisitionsIdIndexHandler,
  postApiV2TokenNewIndexHandler,
  postApiV2TokenRefreshIndexHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v2/accounts/premium/:id/transactions/',
    getApiV2AccountsPremiumIdTransactionsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/accounts/:id/',
    getApiV2AccountsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/accounts/:id/balances/',
    getApiV2AccountsIdBalancesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/accounts/:id/details/',
    getApiV2AccountsIdDetailsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/accounts/:id/transactions/',
    getApiV2AccountsIdTransactionsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/agreements/enduser/',
    getApiV2AgreementsEnduserIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/agreements/enduser/',
    postApiV2AgreementsEnduserIndexHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/agreements/enduser/:id/',
    getApiV2AgreementsEnduserIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/agreements/enduser/:id/',
    deleteApiV2AgreementsEnduserIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/agreements/enduser/:id/accept/',
    putApiV2AgreementsEnduserIdAcceptIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/institutions/',
    getApiV2InstitutionsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/institutions/:id/',
    getApiV2InstitutionsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/payments/',
    getApiV2PaymentsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/payments/',
    postApiV2PaymentsIndexHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/payments/account/',
    getApiV2PaymentsAccountIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/payments/creditors/',
    getApiV2PaymentsCreditorsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/payments/creditors/',
    postApiV2PaymentsCreditorsIndexHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/payments/creditors/:id/',
    getApiV2PaymentsCreditorsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/payments/creditors/:id/',
    deleteApiV2PaymentsCreditorsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/payments/fields/:institution_id/',
    getApiV2PaymentsFieldsInstitutionIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/payments/:id/',
    getApiV2PaymentsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/payments/:id/',
    deleteApiV2PaymentsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/requisitions/',
    getApiV2RequisitionsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/requisitions/',
    postApiV2RequisitionsIndexHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/requisitions/:id/',
    getApiV2RequisitionsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/requisitions/:id/',
    deleteApiV2RequisitionsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/token/new/',
    postApiV2TokenNewIndexHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/token/refresh/',
    postApiV2TokenRefreshIndexHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
