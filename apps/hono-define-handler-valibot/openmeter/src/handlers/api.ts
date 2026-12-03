import { Hono } from 'hono'
import {
  getApiV1AddonsHandler,
  postApiV1AddonsHandler,
  getApiV1AddonsAddonIdHandler,
  putApiV1AddonsAddonIdHandler,
  deleteApiV1AddonsAddonIdHandler,
  postApiV1AddonsAddonIdArchiveHandler,
  postApiV1AddonsAddonIdPublishHandler,
  getApiV1AppsHandler,
  postApiV1AppsCustomInvoicingInvoiceIdDraftSynchronizedHandler,
  postApiV1AppsCustomInvoicingInvoiceIdIssuingSynchronizedHandler,
  postApiV1AppsCustomInvoicingInvoiceIdPaymentStatusHandler,
  getApiV1AppsIdHandler,
  putApiV1AppsIdHandler,
  deleteApiV1AppsIdHandler,
  putApiV1AppsIdStripeApiKeyHandler,
  postApiV1AppsIdStripeWebhookHandler,
  getApiV1BillingCustomersHandler,
  getApiV1BillingCustomersCustomerIdHandler,
  putApiV1BillingCustomersCustomerIdHandler,
  deleteApiV1BillingCustomersCustomerIdHandler,
  postApiV1BillingCustomersCustomerIdInvoicesPendingLinesHandler,
  postApiV1BillingCustomersCustomerIdInvoicesSimulateHandler,
  getApiV1BillingInvoicesHandler,
  postApiV1BillingInvoicesInvoiceHandler,
  getApiV1BillingInvoicesInvoiceIdHandler,
  putApiV1BillingInvoicesInvoiceIdHandler,
  deleteApiV1BillingInvoicesInvoiceIdHandler,
  postApiV1BillingInvoicesInvoiceIdAdvanceHandler,
  postApiV1BillingInvoicesInvoiceIdApproveHandler,
  postApiV1BillingInvoicesInvoiceIdRetryHandler,
  postApiV1BillingInvoicesInvoiceIdSnapshotQuantitiesHandler,
  postApiV1BillingInvoicesInvoiceIdTaxesRecalculateHandler,
  postApiV1BillingInvoicesInvoiceIdVoidHandler,
  getApiV1BillingProfilesHandler,
  postApiV1BillingProfilesHandler,
  getApiV1BillingProfilesIdHandler,
  putApiV1BillingProfilesIdHandler,
  deleteApiV1BillingProfilesIdHandler,
  getApiV1CustomersHandler,
  postApiV1CustomersHandler,
  getApiV1CustomersCustomerIdOrKeyHandler,
  putApiV1CustomersCustomerIdOrKeyHandler,
  deleteApiV1CustomersCustomerIdOrKeyHandler,
  getApiV1CustomersCustomerIdOrKeyAccessHandler,
  getApiV1CustomersCustomerIdOrKeyAppsHandler,
  putApiV1CustomersCustomerIdOrKeyAppsHandler,
  deleteApiV1CustomersCustomerIdOrKeyAppsAppIdHandler,
  getApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValueHandler,
  getApiV1CustomersCustomerIdOrKeyStripeHandler,
  putApiV1CustomersCustomerIdOrKeyStripeHandler,
  postApiV1CustomersCustomerIdOrKeyStripePortalHandler,
  getApiV1CustomersCustomerIdOrKeySubscriptionsHandler,
  getApiV1DebugMetricsHandler,
  getApiV1EntitlementsHandler,
  getApiV1EntitlementsEntitlementIdHandler,
  getApiV1EventsHandler,
  postApiV1EventsHandler,
  getApiV1FeaturesHandler,
  postApiV1FeaturesHandler,
  getApiV1FeaturesFeatureIdHandler,
  deleteApiV1FeaturesFeatureIdHandler,
  getApiV1GrantsHandler,
  deleteApiV1GrantsGrantIdHandler,
  getApiV1InfoCurrenciesHandler,
  getApiV1InfoProgressIdHandler,
  getApiV1MarketplaceListingsHandler,
  getApiV1MarketplaceListingsTypeHandler,
  postApiV1MarketplaceListingsTypeInstallHandler,
  postApiV1MarketplaceListingsTypeInstallApikeyHandler,
  getApiV1MarketplaceListingsTypeInstallOauth2Handler,
  getApiV1MarketplaceListingsTypeInstallOauth2AuthorizeHandler,
  getApiV1MetersHandler,
  postApiV1MetersHandler,
  getApiV1MetersMeterIdOrSlugHandler,
  putApiV1MetersMeterIdOrSlugHandler,
  deleteApiV1MetersMeterIdOrSlugHandler,
  getApiV1MetersMeterIdOrSlugGroupByGroupByKeyValuesHandler,
  getApiV1MetersMeterIdOrSlugQueryHandler,
  postApiV1MetersMeterIdOrSlugQueryHandler,
  getApiV1MetersMeterIdOrSlugSubjectsHandler,
  getApiV1NotificationChannelsHandler,
  postApiV1NotificationChannelsHandler,
  getApiV1NotificationChannelsChannelIdHandler,
  putApiV1NotificationChannelsChannelIdHandler,
  deleteApiV1NotificationChannelsChannelIdHandler,
  getApiV1NotificationEventsHandler,
  getApiV1NotificationEventsEventIdHandler,
  postApiV1NotificationEventsEventIdResendHandler,
  getApiV1NotificationRulesHandler,
  postApiV1NotificationRulesHandler,
  getApiV1NotificationRulesRuleIdHandler,
  putApiV1NotificationRulesRuleIdHandler,
  deleteApiV1NotificationRulesRuleIdHandler,
  postApiV1NotificationRulesRuleIdTestHandler,
  getApiV1PlansHandler,
  postApiV1PlansHandler,
  postApiV1PlansPlanIdOrKeyNextHandler,
  getApiV1PlansPlanIdHandler,
  putApiV1PlansPlanIdHandler,
  deleteApiV1PlansPlanIdHandler,
  getApiV1PlansPlanIdAddonsHandler,
  postApiV1PlansPlanIdAddonsHandler,
  getApiV1PlansPlanIdAddonsPlanAddonIdHandler,
  putApiV1PlansPlanIdAddonsPlanAddonIdHandler,
  deleteApiV1PlansPlanIdAddonsPlanAddonIdHandler,
  postApiV1PlansPlanIdArchiveHandler,
  postApiV1PlansPlanIdPublishHandler,
  getApiV1PortalMetersMeterSlugQueryHandler,
  getApiV1PortalTokensHandler,
  postApiV1PortalTokensHandler,
  postApiV1PortalTokensInvalidateHandler,
  postApiV1StripeCheckoutSessionsHandler,
  getApiV1SubjectsHandler,
  postApiV1SubjectsHandler,
  getApiV1SubjectsSubjectIdOrKeyHandler,
  deleteApiV1SubjectsSubjectIdOrKeyHandler,
  getApiV1SubjectsSubjectIdOrKeyEntitlementsHandler,
  postApiV1SubjectsSubjectIdOrKeyEntitlementsHandler,
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler,
  postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler,
  putApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideHandler,
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueHandler,
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHandler,
  deleteApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHandler,
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistoryHandler,
  postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdResetHandler,
  postApiV1SubscriptionsHandler,
  getApiV1SubscriptionsSubscriptionIdHandler,
  deleteApiV1SubscriptionsSubscriptionIdHandler,
  patchApiV1SubscriptionsSubscriptionIdHandler,
  getApiV1SubscriptionsSubscriptionIdAddonsHandler,
  postApiV1SubscriptionsSubscriptionIdAddonsHandler,
  getApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdHandler,
  patchApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdHandler,
  postApiV1SubscriptionsSubscriptionIdCancelHandler,
  postApiV1SubscriptionsSubscriptionIdChangeHandler,
  postApiV1SubscriptionsSubscriptionIdMigrateHandler,
  postApiV1SubscriptionsSubscriptionIdRestoreHandler,
  postApiV1SubscriptionsSubscriptionIdUnscheduleCancelationHandler,
  getApiV2CustomersCustomerIdOrKeyEntitlementsHandler,
  postApiV2CustomersCustomerIdOrKeyEntitlementsHandler,
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHandler,
  deleteApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHandler,
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler,
  postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler,
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistoryHandler,
  putApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideHandler,
  postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyResetHandler,
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueHandler,
  getApiV2EntitlementsHandler,
  getApiV2EntitlementsEntitlementIdHandler,
  getApiV2EventsHandler,
  getApiV2GrantsHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/addons',
    getApiV1AddonsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/addons',
    postApiV1AddonsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/addons/:addonId',
    getApiV1AddonsAddonIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/addons/:addonId',
    putApiV1AddonsAddonIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/addons/:addonId',
    deleteApiV1AddonsAddonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/addons/:addonId/archive',
    postApiV1AddonsAddonIdArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/addons/:addonId/publish',
    postApiV1AddonsAddonIdPublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/apps',
    getApiV1AppsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/apps/custom-invoicing/:invoiceId/draft/synchronized',
    postApiV1AppsCustomInvoicingInvoiceIdDraftSynchronizedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/apps/custom-invoicing/:invoiceId/issuing/synchronized',
    postApiV1AppsCustomInvoicingInvoiceIdIssuingSynchronizedHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/apps/custom-invoicing/:invoiceId/payment/status',
    postApiV1AppsCustomInvoicingInvoiceIdPaymentStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/apps/:id',
    getApiV1AppsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/apps/:id',
    putApiV1AppsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/apps/:id',
    deleteApiV1AppsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/apps/:id/stripe/api-key',
    putApiV1AppsIdStripeApiKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/apps/:id/stripe/webhook',
    postApiV1AppsIdStripeWebhookHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/billing/customers',
    getApiV1BillingCustomersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/billing/customers/:customerId',
    getApiV1BillingCustomersCustomerIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/billing/customers/:customerId',
    putApiV1BillingCustomersCustomerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/billing/customers/:customerId',
    deleteApiV1BillingCustomersCustomerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/billing/customers/:customerId/invoices/pending-lines',
    postApiV1BillingCustomersCustomerIdInvoicesPendingLinesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/billing/customers/:customerId/invoices/simulate',
    postApiV1BillingCustomersCustomerIdInvoicesSimulateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/billing/invoices',
    getApiV1BillingInvoicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/billing/invoices/invoice',
    postApiV1BillingInvoicesInvoiceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/billing/invoices/:invoiceId',
    getApiV1BillingInvoicesInvoiceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/billing/invoices/:invoiceId',
    putApiV1BillingInvoicesInvoiceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/billing/invoices/:invoiceId',
    deleteApiV1BillingInvoicesInvoiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/advance',
    postApiV1BillingInvoicesInvoiceIdAdvanceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/approve',
    postApiV1BillingInvoicesInvoiceIdApproveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/retry',
    postApiV1BillingInvoicesInvoiceIdRetryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/snapshot-quantities',
    postApiV1BillingInvoicesInvoiceIdSnapshotQuantitiesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/taxes/recalculate',
    postApiV1BillingInvoicesInvoiceIdTaxesRecalculateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/void',
    postApiV1BillingInvoicesInvoiceIdVoidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/billing/profiles',
    getApiV1BillingProfilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/billing/profiles',
    postApiV1BillingProfilesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/billing/profiles/:id',
    getApiV1BillingProfilesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/billing/profiles/:id',
    putApiV1BillingProfilesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/billing/profiles/:id',
    deleteApiV1BillingProfilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/customers',
    getApiV1CustomersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/customers',
    postApiV1CustomersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/customers/:customerIdOrKey',
    getApiV1CustomersCustomerIdOrKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/customers/:customerIdOrKey',
    putApiV1CustomersCustomerIdOrKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/customers/:customerIdOrKey',
    deleteApiV1CustomersCustomerIdOrKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/access',
    getApiV1CustomersCustomerIdOrKeyAccessHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/apps',
    getApiV1CustomersCustomerIdOrKeyAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/customers/:customerIdOrKey/apps',
    putApiV1CustomersCustomerIdOrKeyAppsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/customers/:customerIdOrKey/apps/:appId',
    deleteApiV1CustomersCustomerIdOrKeyAppsAppIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/entitlements/:featureKey/value',
    getApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValueHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/stripe',
    getApiV1CustomersCustomerIdOrKeyStripeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/customers/:customerIdOrKey/stripe',
    putApiV1CustomersCustomerIdOrKeyStripeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/customers/:customerIdOrKey/stripe/portal',
    postApiV1CustomersCustomerIdOrKeyStripePortalHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/subscriptions',
    getApiV1CustomersCustomerIdOrKeySubscriptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/debug/metrics',
    getApiV1DebugMetricsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/entitlements',
    getApiV1EntitlementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/entitlements/:entitlementId',
    getApiV1EntitlementsEntitlementIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/events',
    getApiV1EventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/events',
    postApiV1EventsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/features',
    getApiV1FeaturesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/features',
    postApiV1FeaturesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/features/:featureId',
    getApiV1FeaturesFeatureIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/features/:featureId',
    deleteApiV1FeaturesFeatureIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/grants',
    getApiV1GrantsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/grants/:grantId',
    deleteApiV1GrantsGrantIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/info/currencies',
    getApiV1InfoCurrenciesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/info/progress/:id',
    getApiV1InfoProgressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/marketplace/listings',
    getApiV1MarketplaceListingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/marketplace/listings/:type',
    getApiV1MarketplaceListingsTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/marketplace/listings/:type/install',
    postApiV1MarketplaceListingsTypeInstallHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/marketplace/listings/:type/install/apikey',
    postApiV1MarketplaceListingsTypeInstallApikeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/marketplace/listings/:type/install/oauth2',
    getApiV1MarketplaceListingsTypeInstallOauth2Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/marketplace/listings/:type/install/oauth2/authorize',
    getApiV1MarketplaceListingsTypeInstallOauth2AuthorizeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/meters',
    getApiV1MetersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/meters',
    postApiV1MetersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug',
    getApiV1MetersMeterIdOrSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/meters/:meterIdOrSlug',
    putApiV1MetersMeterIdOrSlugHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/meters/:meterIdOrSlug',
    deleteApiV1MetersMeterIdOrSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug/group-by/:groupByKey/values',
    getApiV1MetersMeterIdOrSlugGroupByGroupByKeyValuesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug/query',
    getApiV1MetersMeterIdOrSlugQueryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/meters/:meterIdOrSlug/query',
    postApiV1MetersMeterIdOrSlugQueryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug/subjects',
    getApiV1MetersMeterIdOrSlugSubjectsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/notification/channels',
    getApiV1NotificationChannelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/notification/channels',
    postApiV1NotificationChannelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/notification/channels/:channelId',
    getApiV1NotificationChannelsChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/notification/channels/:channelId',
    putApiV1NotificationChannelsChannelIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/notification/channels/:channelId',
    deleteApiV1NotificationChannelsChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/notification/events',
    getApiV1NotificationEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/notification/events/:eventId',
    getApiV1NotificationEventsEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/notification/events/:eventId/resend',
    postApiV1NotificationEventsEventIdResendHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/notification/rules',
    getApiV1NotificationRulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/notification/rules',
    postApiV1NotificationRulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/notification/rules/:ruleId',
    getApiV1NotificationRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/notification/rules/:ruleId',
    putApiV1NotificationRulesRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/notification/rules/:ruleId',
    deleteApiV1NotificationRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/notification/rules/:ruleId/test',
    postApiV1NotificationRulesRuleIdTestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/plans',
    getApiV1PlansHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/plans',
    postApiV1PlansHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/plans/:planIdOrKey/next',
    postApiV1PlansPlanIdOrKeyNextHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/plans/:planId',
    getApiV1PlansPlanIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/plans/:planId',
    putApiV1PlansPlanIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/plans/:planId',
    deleteApiV1PlansPlanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/plans/:planId/addons',
    getApiV1PlansPlanIdAddonsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/plans/:planId/addons',
    postApiV1PlansPlanIdAddonsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/plans/:planId/addons/:planAddonId',
    getApiV1PlansPlanIdAddonsPlanAddonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/plans/:planId/addons/:planAddonId',
    putApiV1PlansPlanIdAddonsPlanAddonIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/plans/:planId/addons/:planAddonId',
    deleteApiV1PlansPlanIdAddonsPlanAddonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/plans/:planId/archive',
    postApiV1PlansPlanIdArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/plans/:planId/publish',
    postApiV1PlansPlanIdPublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/portal/meters/:meterSlug/query',
    getApiV1PortalMetersMeterSlugQueryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/portal/tokens',
    getApiV1PortalTokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/portal/tokens',
    postApiV1PortalTokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/portal/tokens/invalidate',
    postApiV1PortalTokensInvalidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/stripe/checkout/sessions',
    postApiV1StripeCheckoutSessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/subjects',
    getApiV1SubjectsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/subjects',
    postApiV1SubjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey',
    getApiV1SubjectsSubjectIdOrKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/subjects/:subjectIdOrKey',
    deleteApiV1SubjectsSubjectIdOrKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements',
    getApiV1SubjectsSubjectIdOrKeyEntitlementsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/subjects/:subjectIdOrKey/entitlements',
    postApiV1SubjectsSubjectIdOrKeyEntitlementsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/override',
    putApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/value',
    getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId',
    getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId',
    deleteApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId/history',
    getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistoryHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId/reset',
    postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdResetHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/subscriptions',
    postApiV1SubscriptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/subscriptions/:subscriptionId',
    getApiV1SubscriptionsSubscriptionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/subscriptions/:subscriptionId',
    deleteApiV1SubscriptionsSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId',
    patchApiV1SubscriptionsSubscriptionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/subscriptions/:subscriptionId/addons',
    getApiV1SubscriptionsSubscriptionIdAddonsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/addons',
    postApiV1SubscriptionsSubscriptionIdAddonsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/subscriptions/:subscriptionId/addons/:subscriptionAddonId',
    getApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId/addons/:subscriptionAddonId',
    patchApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/cancel',
    postApiV1SubscriptionsSubscriptionIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/change',
    postApiV1SubscriptionsSubscriptionIdChangeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/migrate',
    postApiV1SubscriptionsSubscriptionIdMigrateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/restore',
    postApiV1SubscriptionsSubscriptionIdRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/unschedule-cancelation',
    postApiV1SubscriptionsSubscriptionIdUnscheduleCancelationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements',
    getApiV2CustomersCustomerIdOrKeyEntitlementsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/customers/:customerIdOrKey/entitlements',
    postApiV2CustomersCustomerIdOrKeyEntitlementsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey',
    getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey',
    deleteApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/history',
    getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistoryHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/override',
    putApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/reset',
    postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyResetHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/value',
    getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/entitlements',
    getApiV2EntitlementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/entitlements/:entitlementId',
    getApiV2EntitlementsEntitlementIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/events',
    getApiV2EventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/grants',
    getApiV2GrantsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
