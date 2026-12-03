import { Hono } from 'hono'
import {
  postSubscriptionsSubscriptionIdRemoveAdvanceInvoiceScheduleHandler,
  postSubscriptionsSubscriptionIdUpdateForItemsHandler,
  postSubscriptionsSubscriptionIdRemoveCouponsHandler,
  postSubscriptionsSubscriptionIdResumeHandler,
  postSubscriptionsSubscriptionIdCancelForItemsHandler,
  postSubscriptionsSubscriptionIdRegenerateInvoiceHandler,
  getSubscriptionsHandler,
  postSubscriptionsSubscriptionIdMoveHandler,
  getSubscriptionsSubscriptionIdRetrieveAdvanceInvoiceScheduleHandler,
  postSubscriptionsSubscriptionIdRemoveScheduledCancellationHandler,
  getSubscriptionsSubscriptionIdRetrieveWithScheduledChangesHandler,
  postSubscriptionsSubscriptionIdReactivateHandler,
  postSubscriptionsSubscriptionIdChargeFutureRenewalsHandler,
  postSubscriptionsSubscriptionIdAddChargeAtTermEndHandler,
  postSubscriptionsSubscriptionIdRemoveScheduledChangesHandler,
  postSubscriptionsSubscriptionIdChangeTermEndHandler,
  postSubscriptionsSubscriptionIdDeleteHandler,
  postSubscriptionsSubscriptionIdImportUnbilledChargesHandler,
  postSubscriptionsSubscriptionIdRemoveScheduledResumptionHandler,
  getSubscriptionsSubscriptionIdHandler,
  postSubscriptionsSubscriptionIdImportContractTermHandler,
  postSubscriptionsSubscriptionIdOverrideBillingProfileHandler,
  postSubscriptionsSubscriptionIdRemoveScheduledPauseHandler,
  postSubscriptionsSubscriptionIdEditAdvanceInvoiceScheduleHandler,
  getSubscriptionsSubscriptionIdDiscountsHandler,
  getSubscriptionsSubscriptionIdContractTermsHandler,
  postSubscriptionsSubscriptionIdPauseHandler,
  getSubscriptionsSubscriptionIdScheduledChangesHandler,
  postSubscriptionsSubscriptionIdUpdateScheduledChangesHandler,
  getSubscriptionsSubscriptionIdRenewalEstimateHandler,
  postSubscriptionsSubscriptionIdCancelSubscriptionForItemsEstimateHandler,
  postSubscriptionsSubscriptionIdResumeSubscriptionEstimateHandler,
  postSubscriptionsSubscriptionIdRegenerateInvoiceEstimateHandler,
  postSubscriptionsSubscriptionIdChangeTermEndEstimateHandler,
  postSubscriptionsSubscriptionIdPauseSubscriptionEstimateHandler,
  postSubscriptionsSubscriptionIdAdvanceInvoiceEstimateHandler,
  getSubscriptionsSubscriptionIdUsagesHandler,
  postSubscriptionsSubscriptionIdUsagesHandler,
  postSubscriptionsSubscriptionIdDeleteUsageHandler,
  postSubscriptionsSubscriptionIdSubscriptionEntitlementsSetAvailabilityHandler,
  getSubscriptionsSubscriptionIdSubscriptionEntitlementsHandler,
  getSubscriptionsSubscriptionIdEntitlementOverridesHandler,
  postSubscriptionsSubscriptionIdEntitlementOverridesHandler,
  postSubscriptionsSubscriptionIdCreateRampHandler,
  getSubscriptionsSubscriptionIdUsageSummaryHandler,
  getSubscriptionsSubscriptionIdUsageChargesHandler,
  getSubscriptionsSubscriptionIdApplicableAlertsHandler,
  getSubscriptionsSubscriptionIdAlertStatusesHandler,
} from '../routes'

export const subscriptionsHandler = new Hono()
  .post(
    '/subscriptions/:subscription-id/remove_advance_invoice_schedule',
    postSubscriptionsSubscriptionIdRemoveAdvanceInvoiceScheduleHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/subscriptions/:subscription-id/update_for_items',
    postSubscriptionsSubscriptionIdUpdateForItemsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription-id/remove_coupons',
    postSubscriptionsSubscriptionIdRemoveCouponsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription-id/resume',
    postSubscriptionsSubscriptionIdResumeHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription-id/cancel_for_items',
    postSubscriptionsSubscriptionIdCancelForItemsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription-id/regenerate_invoice',
    postSubscriptionsSubscriptionIdRegenerateInvoiceHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/subscriptions',
    getSubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription-id/move',
    postSubscriptionsSubscriptionIdMoveHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscription-id/retrieve_advance_invoice_schedule',
    getSubscriptionsSubscriptionIdRetrieveAdvanceInvoiceScheduleHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/subscriptions/:subscription-id/remove_scheduled_cancellation',
    postSubscriptionsSubscriptionIdRemoveScheduledCancellationHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/subscriptions/:subscription-id/retrieve_with_scheduled_changes',
    getSubscriptionsSubscriptionIdRetrieveWithScheduledChangesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/subscriptions/:subscription-id/reactivate',
    postSubscriptionsSubscriptionIdReactivateHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription-id/charge_future_renewals',
    postSubscriptionsSubscriptionIdChargeFutureRenewalsHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/subscriptions/:subscription-id/add_charge_at_term_end',
    postSubscriptionsSubscriptionIdAddChargeAtTermEndHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/subscriptions/:subscription-id/remove_scheduled_changes',
    postSubscriptionsSubscriptionIdRemoveScheduledChangesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/subscriptions/:subscription-id/change_term_end',
    postSubscriptionsSubscriptionIdChangeTermEndHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription-id/delete',
    postSubscriptionsSubscriptionIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription-id/import_unbilled_charges',
    postSubscriptionsSubscriptionIdImportUnbilledChargesHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/subscriptions/:subscription-id/remove_scheduled_resumption',
    postSubscriptionsSubscriptionIdRemoveScheduledResumptionHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/subscriptions/:subscription-id',
    getSubscriptionsSubscriptionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription-id/import_contract_term',
    postSubscriptionsSubscriptionIdImportContractTermHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/subscriptions/:subscription-id/override_billing_profile',
    postSubscriptionsSubscriptionIdOverrideBillingProfileHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/subscriptions/:subscription-id/remove_scheduled_pause',
    postSubscriptionsSubscriptionIdRemoveScheduledPauseHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription-id/edit_advance_invoice_schedule',
    postSubscriptionsSubscriptionIdEditAdvanceInvoiceScheduleHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/subscriptions/:subscription-id/discounts',
    getSubscriptionsSubscriptionIdDiscountsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscription-id/contract_terms',
    getSubscriptionsSubscriptionIdContractTermsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription-id/pause',
    postSubscriptionsSubscriptionIdPauseHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscription-id/scheduled_changes',
    getSubscriptionsSubscriptionIdScheduledChangesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription-id/update_scheduled_changes',
    postSubscriptionsSubscriptionIdUpdateScheduledChangesHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/subscriptions/:subscription-id/renewal_estimate',
    getSubscriptionsSubscriptionIdRenewalEstimateHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription-id/cancel_subscription_for_items_estimate',
    postSubscriptionsSubscriptionIdCancelSubscriptionForItemsEstimateHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/subscriptions/:subscription-id/resume_subscription_estimate',
    postSubscriptionsSubscriptionIdResumeSubscriptionEstimateHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/subscriptions/:subscription-id/regenerate_invoice_estimate',
    postSubscriptionsSubscriptionIdRegenerateInvoiceEstimateHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/subscriptions/:subscription-id/change_term_end_estimate',
    postSubscriptionsSubscriptionIdChangeTermEndEstimateHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/subscriptions/:subscription-id/pause_subscription_estimate',
    postSubscriptionsSubscriptionIdPauseSubscriptionEstimateHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/subscriptions/:subscription-id/advance_invoice_estimate',
    postSubscriptionsSubscriptionIdAdvanceInvoiceEstimateHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/subscriptions/:subscription-id/usages',
    getSubscriptionsSubscriptionIdUsagesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription-id/usages',
    postSubscriptionsSubscriptionIdUsagesHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription-id/delete_usage',
    postSubscriptionsSubscriptionIdDeleteUsageHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:subscription-id/subscription_entitlements/set_availability',
    postSubscriptionsSubscriptionIdSubscriptionEntitlementsSetAvailabilityHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/subscriptions/:subscription-id/subscription_entitlements',
    getSubscriptionsSubscriptionIdSubscriptionEntitlementsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/subscriptions/:subscription-id/entitlement_overrides',
    getSubscriptionsSubscriptionIdEntitlementOverridesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/subscriptions/:subscription-id/entitlement_overrides',
    postSubscriptionsSubscriptionIdEntitlementOverridesHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/subscriptions/:subscription-id/create_ramp',
    postSubscriptionsSubscriptionIdCreateRampHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscription-id/usage_summary',
    getSubscriptionsSubscriptionIdUsageSummaryHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscription-id/usage_charges',
    getSubscriptionsSubscriptionIdUsageChargesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscription-id/applicable_alerts',
    getSubscriptionsSubscriptionIdApplicableAlertsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/subscriptions/:subscription-id/alert_statuses',
    getSubscriptionsSubscriptionIdAlertStatusesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
