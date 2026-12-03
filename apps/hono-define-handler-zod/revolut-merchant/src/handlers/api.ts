import { Hono } from 'hono'
import {
  getApiOrdersHandler,
  postApiOrdersHandler,
  getApiOrdersOrderIdHandler,
  patchApiOrdersOrderIdHandler,
  postApiOrdersOrderIdIncrementAuthorisationHandler,
  postApiOrdersOrderIdCaptureHandler,
  postApiOrdersOrderIdCancelHandler,
  postApiOrdersOrderIdRefundHandler,
  getApiOrdersOrderIdPaymentsHandler,
  postApiOrdersOrderIdPaymentsHandler,
  getApiCustomersHandler,
  postApiCustomersHandler,
  getApiCustomersCustomerIdHandler,
  deleteApiCustomersCustomerIdHandler,
  patchApiCustomersCustomerIdHandler,
  getApiCustomersCustomerIdPaymentMethodsHandler,
  getApiCustomersCustomerIdPaymentMethodsPaymentMethodIdHandler,
  deleteApiCustomersCustomerIdPaymentMethodsPaymentMethodIdHandler,
  patchApiCustomersCustomerIdPaymentMethodsPaymentMethodIdHandler,
  getApiDisputesHandler,
  getApiDisputesDisputeIdHandler,
  postApiDisputesDisputeIdAcceptHandler,
  postApiDisputesDisputeIdEvidencesHandler,
  postApiDisputesDisputeIdChallengeHandler,
  getApiPaymentsPaymentIdHandler,
  getApiSubscriptionPlansHandler,
  postApiSubscriptionPlansHandler,
  getApiSubscriptionPlansSubscriptionPlanIdHandler,
  getApiSubscriptionsHandler,
  postApiSubscriptionsHandler,
  getApiSubscriptionsSubscriptionIdHandler,
  patchApiSubscriptionsSubscriptionIdHandler,
  postApiSubscriptionsSubscriptionIdCancelHandler,
  postApiSubscriptionsSubscriptionIdChangePlanHandler,
  postApiSubscriptionsSubscriptionIdChangeRenewalDateHandler,
  getApiSubscriptionsSubscriptionIdCyclesHandler,
  getApiSubscriptionsSubscriptionIdCyclesCycleIdHandler,
  getApiSubscriptionUsagesHandler,
  postApiSubscriptionUsagesHandler,
  getApiSubscriptionUsagesUsageIdHandler,
  deleteApiSubscriptionUsagesUsageIdHandler,
  patchApiSubscriptionUsagesUsageIdHandler,
  getApiPayoutsHandler,
  getApiPayoutsPayoutIdHandler,
  postApiReportRunsHandler,
  getApiReportRunsReportRunIdHandler,
  getApiReportRunsReportRunIdFileHandler,
  getApiWebhooksHandler,
  postApiWebhooksHandler,
  getApiWebhooksWebhookIdHandler,
  deleteApiWebhooksWebhookIdHandler,
  patchApiWebhooksWebhookIdHandler,
  postApiWebhooksWebhookIdRotateSigningSecretHandler,
  postApiApplePayDomainsRegisterHandler,
  postApiApplePayDomainsUnregisterHandler,
  getApiSynchronousWebhooksHandler,
  postApiSynchronousWebhooksHandler,
  deleteApiSynchronousWebhooksSynchronousWebhookIdHandler,
  getApiLocationsHandler,
  postApiLocationsHandler,
  getApiLocationsLocationIdHandler,
  deleteApiLocationsLocationIdHandler,
  patchApiLocationsLocationIdHandler,
  getApiTerminalsHandler,
  postApiOrdersOrderIdPaymentIntentsHandler,
  getApiPaymentIntentsPaymentIntentIdHandler,
  postApiPaymentIntentsPaymentIntentIdCancelHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/orders',
    getApiOrdersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/orders',
    postApiOrdersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/orders/:order_id',
    getApiOrdersOrderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/orders/:order_id',
    patchApiOrdersOrderIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/orders/:order_id/increment-authorisation',
    postApiOrdersOrderIdIncrementAuthorisationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/orders/:order_id/capture',
    postApiOrdersOrderIdCaptureHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/orders/:order_id/cancel',
    postApiOrdersOrderIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/orders/:order_id/refund',
    postApiOrdersOrderIdRefundHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/orders/:order_id/payments',
    getApiOrdersOrderIdPaymentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/orders/:order_id/payments',
    postApiOrdersOrderIdPaymentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/customers',
    getApiCustomersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/customers',
    postApiCustomersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/customers/:customer_id',
    getApiCustomersCustomerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/customers/:customer_id',
    deleteApiCustomersCustomerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/customers/:customer_id',
    patchApiCustomersCustomerIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/customers/:customer_id/payment-methods',
    getApiCustomersCustomerIdPaymentMethodsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/customers/:customer_id/payment-methods/:payment_method_id',
    getApiCustomersCustomerIdPaymentMethodsPaymentMethodIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/customers/:customer_id/payment-methods/:payment_method_id',
    deleteApiCustomersCustomerIdPaymentMethodsPaymentMethodIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/customers/:customer_id/payment-methods/:payment_method_id',
    patchApiCustomersCustomerIdPaymentMethodsPaymentMethodIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/disputes',
    getApiDisputesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/disputes/:dispute_id',
    getApiDisputesDisputeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/disputes/:dispute_id/accept',
    postApiDisputesDisputeIdAcceptHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/disputes/:dispute_id/evidences',
    postApiDisputesDisputeIdEvidencesHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/disputes/:dispute_id/challenge',
    postApiDisputesDisputeIdChallengeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/payments/:payment_id',
    getApiPaymentsPaymentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/subscription-plans',
    getApiSubscriptionPlansHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/subscription-plans',
    postApiSubscriptionPlansHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/subscription-plans/:subscription_plan_id',
    getApiSubscriptionPlansSubscriptionPlanIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/subscriptions',
    getApiSubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/subscriptions',
    postApiSubscriptionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/subscriptions/:subscription_id',
    getApiSubscriptionsSubscriptionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/subscriptions/:subscription_id',
    patchApiSubscriptionsSubscriptionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/subscriptions/:subscription_id/cancel',
    postApiSubscriptionsSubscriptionIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/subscriptions/:subscription_id/change-plan',
    postApiSubscriptionsSubscriptionIdChangePlanHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/subscriptions/:subscription_id/change-renewal-date',
    postApiSubscriptionsSubscriptionIdChangeRenewalDateHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/subscriptions/:subscription_id/cycles',
    getApiSubscriptionsSubscriptionIdCyclesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/subscriptions/:subscription_id/cycles/:cycle_id',
    getApiSubscriptionsSubscriptionIdCyclesCycleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/subscription-usages',
    getApiSubscriptionUsagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/subscription-usages',
    postApiSubscriptionUsagesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/subscription-usages/:usage_id',
    getApiSubscriptionUsagesUsageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/subscription-usages/:usage_id',
    deleteApiSubscriptionUsagesUsageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/subscription-usages/:usage_id',
    patchApiSubscriptionUsagesUsageIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/payouts',
    getApiPayoutsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/payouts/:payout_id',
    getApiPayoutsPayoutIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/report-runs',
    postApiReportRunsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/report-runs/:report_run_id',
    getApiReportRunsReportRunIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/report-runs/:report_run_id/file',
    getApiReportRunsReportRunIdFileHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/webhooks',
    getApiWebhooksHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/webhooks',
    postApiWebhooksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/webhooks/:webhook_id',
    getApiWebhooksWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/webhooks/:webhook_id',
    deleteApiWebhooksWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/webhooks/:webhook_id',
    patchApiWebhooksWebhookIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/webhooks/:webhook_id/rotate-signing-secret',
    postApiWebhooksWebhookIdRotateSigningSecretHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/apple-pay/domains/register',
    postApiApplePayDomainsRegisterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/apple-pay/domains/unregister',
    postApiApplePayDomainsUnregisterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/synchronous-webhooks',
    getApiSynchronousWebhooksHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/synchronous-webhooks',
    postApiSynchronousWebhooksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/synchronous-webhooks/:synchronous_webhook_id',
    deleteApiSynchronousWebhooksSynchronousWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/locations',
    getApiLocationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/locations',
    postApiLocationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/locations/:location_id',
    getApiLocationsLocationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/locations/:location_id',
    deleteApiLocationsLocationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/locations/:location_id',
    patchApiLocationsLocationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/terminals',
    getApiTerminalsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/orders/:order_id/payment-intents',
    postApiOrdersOrderIdPaymentIntentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/payment-intents/:payment_intent_id',
    getApiPaymentIntentsPaymentIntentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/payment-intents/:payment_intent_id/cancel',
    postApiPaymentIntentsPaymentIntentIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
