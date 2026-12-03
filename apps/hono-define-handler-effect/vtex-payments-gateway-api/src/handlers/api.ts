import { Hono } from 'hono'
import {
  postApiPubTransactionsTransactionIdPaymentsHandler,
  getApiPvtAffiliationsHandler,
  postApiPvtAffiliationsHandler,
  getApiPvtAffiliationsAffiliationIdHandler,
  putApiPvtAffiliationsAffiliationIdHandler,
  getApiPvtInstallmentsHandler,
  getApiPvtMerchantsPaymentSystemsHandler,
  getApiPvtRulesHandler,
  postApiPvtRulesHandler,
  getApiPvtRulesRuleIdHandler,
  putApiPvtRulesRuleIdHandler,
  deleteApiPvtRulesRuleIdHandler,
  postApiPvtTransactionsHandler,
  getApiPvtTransactionsTransactionIdHandler,
  postApiPvtTransactionsTransactionIdAdditionalDataHandler,
  postApiPvtTransactionsTransactionIdAuthorizationRequestHandler,
  postApiPvtTransactionsTransactionIdCancellationRequestHandler,
  postApiPvtTransactionsTransactionIdPaymentsHandler,
  getApiPvtTransactionsTransactionIdPaymentsPaymentIdHandler,
  postApiPvtTransactionsTransactionIdRefundingRequestHandler,
  postApiPvtTransactionsTransactionIdSettlementRequestHandler,
  getApiPvtTransactionsTransactionIdSettlementsHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/pub/transactions/:transactionId/payments',
    postApiPubTransactionsTransactionIdPaymentsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/pvt/affiliations',
    getApiPvtAffiliationsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pvt/affiliations',
    postApiPvtAffiliationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pvt/affiliations/:affiliationId',
    getApiPvtAffiliationsAffiliationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/pvt/affiliations/:affiliationId',
    putApiPvtAffiliationsAffiliationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pvt/installments',
    getApiPvtInstallmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pvt/merchants/payment-systems',
    getApiPvtMerchantsPaymentSystemsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pvt/rules',
    getApiPvtRulesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pvt/rules',
    postApiPvtRulesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pvt/rules/:ruleId',
    getApiPvtRulesRuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/pvt/rules/:ruleId',
    putApiPvtRulesRuleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/pvt/rules/:ruleId',
    deleteApiPvtRulesRuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pvt/transactions',
    postApiPvtTransactionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pvt/transactions/:transactionId',
    getApiPvtTransactionsTransactionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pvt/transactions/:transactionId/additional-data',
    postApiPvtTransactionsTransactionIdAdditionalDataHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/pvt/transactions/:transactionId/authorization-request',
    postApiPvtTransactionsTransactionIdAuthorizationRequestHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/pvt/transactions/:transactionId/cancellation-request',
    postApiPvtTransactionsTransactionIdCancellationRequestHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/pvt/transactions/:transactionId/payments',
    postApiPvtTransactionsTransactionIdPaymentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pvt/transactions/:transactionId/payments/:paymentId',
    getApiPvtTransactionsTransactionIdPaymentsPaymentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pvt/transactions/:transactionId/refunding-request',
    postApiPvtTransactionsTransactionIdRefundingRequestHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/pvt/transactions/:transactionId/settlement-request',
    postApiPvtTransactionsTransactionIdSettlementRequestHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/pvt/transactions/:transactionId/settlements',
    getApiPvtTransactionsTransactionIdSettlementsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
