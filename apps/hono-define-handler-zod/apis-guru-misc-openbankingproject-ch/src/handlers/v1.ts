import { Hono } from 'hono'
import {
  getV1AccountsHandler,
  getV1AccountsAccountIdHandler,
  getV1AccountsAccountIdBalancesHandler,
  getV1AccountsAccountIdTransactionsHandler,
  getV1AccountsAccountIdTransactionsTransactionIdHandler,
  postV1ConsentsHandler,
  getV1ConsentsConsentIdHandler,
  deleteV1ConsentsConsentIdHandler,
  getV1ConsentsConsentIdAuthorisationsHandler,
  postV1ConsentsConsentIdAuthorisationsHandler,
  getV1ConsentsConsentIdAuthorisationsAuthorisationIdHandler,
  putV1ConsentsConsentIdAuthorisationsAuthorisationIdHandler,
  getV1ConsentsConsentIdStatusHandler,
  postV1FundsConfirmationsHandler,
  postV1SigningBasketsHandler,
  getV1SigningBasketsBasketIdHandler,
  deleteV1SigningBasketsBasketIdHandler,
  getV1SigningBasketsBasketIdAuthorisationsHandler,
  postV1SigningBasketsBasketIdAuthorisationsHandler,
  getV1SigningBasketsBasketIdAuthorisationsAuthorisationIdHandler,
  putV1SigningBasketsBasketIdAuthorisationsAuthorisationIdHandler,
  getV1SigningBasketsBasketIdStatusHandler,
  postV1PaymentServicePaymentProductHandler,
  getV1PaymentServicePaymentProductPaymentIdHandler,
  deleteV1PaymentServicePaymentProductPaymentIdHandler,
  getV1PaymentServicePaymentProductPaymentIdAuthorisationsHandler,
  postV1PaymentServicePaymentProductPaymentIdAuthorisationsHandler,
  getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdHandler,
  putV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdHandler,
  getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsHandler,
  postV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsHandler,
  getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdHandler,
  putV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdHandler,
  getV1PaymentServicePaymentProductPaymentIdStatusHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/accounts',
    getV1AccountsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account-id',
    getV1AccountsAccountIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account-id/balances',
    getV1AccountsAccountIdBalancesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account-id/transactions',
    getV1AccountsAccountIdTransactionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account-id/transactions/:transactionId',
    getV1AccountsAccountIdTransactionsTransactionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/consents',
    postV1ConsentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/consents/:consentId',
    getV1ConsentsConsentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/consents/:consentId',
    deleteV1ConsentsConsentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/consents/:consentId/authorisations',
    getV1ConsentsConsentIdAuthorisationsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/consents/:consentId/authorisations',
    postV1ConsentsConsentIdAuthorisationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/consents/:consentId/authorisations/:authorisationId',
    getV1ConsentsConsentIdAuthorisationsAuthorisationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/consents/:consentId/authorisations/:authorisationId',
    putV1ConsentsConsentIdAuthorisationsAuthorisationIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/consents/:consentId/status',
    getV1ConsentsConsentIdStatusHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/funds-confirmations',
    postV1FundsConfirmationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/signing-baskets',
    postV1SigningBasketsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/signing-baskets/:basketId',
    getV1SigningBasketsBasketIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/signing-baskets/:basketId',
    deleteV1SigningBasketsBasketIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/signing-baskets/:basketId/authorisations',
    getV1SigningBasketsBasketIdAuthorisationsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/signing-baskets/:basketId/authorisations',
    postV1SigningBasketsBasketIdAuthorisationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/signing-baskets/:basketId/authorisations/:authorisationId',
    getV1SigningBasketsBasketIdAuthorisationsAuthorisationIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/signing-baskets/:basketId/authorisations/:authorisationId',
    putV1SigningBasketsBasketIdAuthorisationsAuthorisationIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/signing-baskets/:basketId/status',
    getV1SigningBasketsBasketIdStatusHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:payment-service/:payment-product',
    postV1PaymentServicePaymentProductHandler(async (c, { param, header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId',
    getV1PaymentServicePaymentProductPaymentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:payment-service/:payment-product/:paymentId',
    deleteV1PaymentServicePaymentProductPaymentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations',
    getV1PaymentServicePaymentProductPaymentIdAuthorisationsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations',
    postV1PaymentServicePaymentProductPaymentIdAuthorisationsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations/:authorisationId',
    getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations/:authorisationId',
    putV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/cancellation-authorisations',
    getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/:payment-service/:payment-product/:paymentId/cancellation-authorisations',
    postV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/cancellation-authorisations/:authorisationId',
    getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/:payment-service/:payment-product/:paymentId/cancellation-authorisations/:authorisationId',
    putV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/status',
    getV1PaymentServicePaymentProductPaymentIdStatusHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
