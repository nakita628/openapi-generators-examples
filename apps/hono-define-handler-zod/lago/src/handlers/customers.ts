import { Hono } from 'hono'
import {
  getCustomersHandler,
  postCustomersHandler,
  getCustomersExternalCustomerIdHandler,
  deleteCustomersExternalCustomerIdHandler,
  getCustomersExternalCustomerIdAppliedCouponsHandler,
  deleteCustomersExternalCustomerIdAppliedCouponsAppliedCouponIdHandler,
  getCustomersExternalCustomerIdCreditNotesHandler,
  getCustomersExternalCustomerIdInvoicesHandler,
  getCustomersExternalCustomerIdPaymentsHandler,
  getCustomersExternalCustomerIdPaymentRequestsHandler,
  getCustomersExternalCustomerIdPortalUrlHandler,
  getCustomersExternalCustomerIdSubscriptionsHandler,
  getCustomersExternalCustomerIdWalletsHandler,
  postCustomersExternalCustomerIdWalletsHandler,
  getCustomersExternalCustomerIdWalletsCodeHandler,
  putCustomersExternalCustomerIdWalletsCodeHandler,
  deleteCustomersExternalCustomerIdWalletsCodeHandler,
  postCustomersExternalCustomerIdWalletsWalletCodeMetadataHandler,
  deleteCustomersExternalCustomerIdWalletsWalletCodeMetadataHandler,
  patchCustomersExternalCustomerIdWalletsWalletCodeMetadataHandler,
  deleteCustomersExternalCustomerIdWalletsWalletCodeMetadataKeyHandler,
  getCustomersExternalCustomerIdWalletsWalletCodeAlertsHandler,
  postCustomersExternalCustomerIdWalletsWalletCodeAlertsHandler,
  deleteCustomersExternalCustomerIdWalletsWalletCodeAlertsHandler,
  getCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeHandler,
  putCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeHandler,
  deleteCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeHandler,
  getCustomersExternalCustomerIdCurrentUsageHandler,
  getCustomersExternalCustomerIdProjectedUsageHandler,
  getCustomersExternalCustomerIdPastUsageHandler,
  getCustomersExternalCustomerIdAttributedUsageHandler,
  postCustomersExternalCustomerIdCheckoutUrlHandler,
  getCustomersExternalCustomerIdPaymentMethodsHandler,
  putCustomersExternalCustomerIdPaymentMethodsLagoIdSetAsDefaultHandler,
  deleteCustomersExternalCustomerIdPaymentMethodsLagoIdHandler,
} from '../routes'

export const customersHandler = new Hono()
  .get(
    '/customers',
    getCustomersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers',
    postCustomersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:external_customer_id',
    getCustomersExternalCustomerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/customers/:external_customer_id',
    deleteCustomersExternalCustomerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:external_customer_id/applied_coupons',
    getCustomersExternalCustomerIdAppliedCouponsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/customers/:external_customer_id/applied_coupons/:applied_coupon_id',
    deleteCustomersExternalCustomerIdAppliedCouponsAppliedCouponIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/customers/:external_customer_id/credit_notes',
    getCustomersExternalCustomerIdCreditNotesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:external_customer_id/invoices',
    getCustomersExternalCustomerIdInvoicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:external_customer_id/payments',
    getCustomersExternalCustomerIdPaymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:external_customer_id/payment_requests',
    getCustomersExternalCustomerIdPaymentRequestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:external_customer_id/portal_url',
    getCustomersExternalCustomerIdPortalUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:external_customer_id/subscriptions',
    getCustomersExternalCustomerIdSubscriptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:external_customer_id/wallets',
    getCustomersExternalCustomerIdWalletsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:external_customer_id/wallets',
    postCustomersExternalCustomerIdWalletsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:external_customer_id/wallets/:code',
    getCustomersExternalCustomerIdWalletsCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/customers/:external_customer_id/wallets/:code',
    putCustomersExternalCustomerIdWalletsCodeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/customers/:external_customer_id/wallets/:code',
    deleteCustomersExternalCustomerIdWalletsCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata',
    postCustomersExternalCustomerIdWalletsWalletCodeMetadataHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata',
    deleteCustomersExternalCustomerIdWalletsWalletCodeMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata',
    patchCustomersExternalCustomerIdWalletsWalletCodeMetadataHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata/:key',
    deleteCustomersExternalCustomerIdWalletsWalletCodeMetadataKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts',
    getCustomersExternalCustomerIdWalletsWalletCodeAlertsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts',
    postCustomersExternalCustomerIdWalletsWalletCodeAlertsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts',
    deleteCustomersExternalCustomerIdWalletsWalletCodeAlertsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts/:code',
    getCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts/:code',
    putCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts/:code',
    deleteCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:external_customer_id/current_usage',
    getCustomersExternalCustomerIdCurrentUsageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:external_customer_id/projected_usage',
    getCustomersExternalCustomerIdProjectedUsageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:external_customer_id/past_usage',
    getCustomersExternalCustomerIdPastUsageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:external_customer_id/attributed_usage',
    getCustomersExternalCustomerIdAttributedUsageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:external_customer_id/checkout_url',
    postCustomersExternalCustomerIdCheckoutUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:external_customer_id/payment_methods',
    getCustomersExternalCustomerIdPaymentMethodsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/customers/:external_customer_id/payment_methods/:lago_id/set_as_default',
    putCustomersExternalCustomerIdPaymentMethodsLagoIdSetAsDefaultHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/customers/:external_customer_id/payment_methods/:lago_id',
    deleteCustomersExternalCustomerIdPaymentMethodsLagoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
