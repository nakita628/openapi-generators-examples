import { Hono } from 'hono'
import {
  addressesHandler,
  alertsHandler,
  attachedItemsHandler,
  batchHandler,
  businessEntitiesHandler,
  businessRulesHandler,
  businessRulesetsHandler,
  cardsHandler,
  collectionsPaymentPromisesHandler,
  commentsHandler,
  configurationsHandler,
  couponCodesHandler,
  couponSetsHandler,
  couponsHandler,
  creditNotesHandler,
  creditUnitsHandler,
  csvTaxRulesHandler,
  currenciesHandler,
  customFieldConfigsHandler,
  customersHandler,
  differentialPricesHandler,
  disputesHandler,
  einvoicesHandler,
  entitlementsHandler,
  estimatesHandler,
  eventsHandler,
  exportsHandler,
  featuresHandler,
  fullExportsHandler,
  gatewayRequestLogsHandler,
  gatewayWebhookLogsHandler,
  giftsHandler,
  grantBlocksHandler,
  hostedPagesHandler,
  inAppSubscriptionsHandler,
  invoicesHandler,
  itemFamiliesHandler,
  itemPricesHandler,
  itemsHandler,
  ledgerAccountBalancesHandler,
  ledgerOperationsHandler,
  meteredFeaturesHandler,
  metersHandler,
  nonSubscriptionsHandler,
  offerEventsHandler,
  offerFulfillmentsHandler,
  omnichannelOneTimeOrdersHandler,
  omnichannelSubscriptionItemsHandler,
  omnichannelSubscriptionsHandler,
  ordersHandler,
  organizationDetailsHandler,
  paymentIntentsHandler,
  paymentScheduleSchemesHandler,
  paymentSchedulesHandler,
  paymentSourcesHandler,
  paymentVouchersHandler,
  pc2MigrationItemFamiliesHandler,
  pc2MigrationItemPricesHandler,
  pc2MigrationItemsHandler,
  pc2MigrationsHandler,
  personalizedOffersHandler,
  portalSessionsHandler,
  priceRampsHandler,
  priceVariantsHandler,
  pricingPageSessionsHandler,
  productsHandler,
  promotionalCreditsHandler,
  promotionalGrantsHandler,
  purchasesHandler,
  quotesHandler,
  rampsHandler,
  recordedPurchasesHandler,
  resourceMigrationsHandler,
  retrySegmentsHandler,
  rulesHandler,
  siteMigrationDetailsHandler,
  sitePcMetaRecordsHandler,
  subscriptionsHandler,
  timeMachinesHandler,
  tokensHandler,
  transactionsHandler,
  unbilledChargesHandler,
  usageEventsHandler,
  usageFilesHandler,
  usagesHandler,
  variantsHandler,
  vaultedPaymentMethodsHandler,
  virtualBankAccountsHandler,
  webhookEndpointsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', addressesHandler)
  .route('/', alertsHandler)
  .route('/', attachedItemsHandler)
  .route('/', batchHandler)
  .route('/', businessEntitiesHandler)
  .route('/', businessRulesHandler)
  .route('/', businessRulesetsHandler)
  .route('/', cardsHandler)
  .route('/', collectionsPaymentPromisesHandler)
  .route('/', commentsHandler)
  .route('/', configurationsHandler)
  .route('/', couponCodesHandler)
  .route('/', couponSetsHandler)
  .route('/', couponsHandler)
  .route('/', creditNotesHandler)
  .route('/', creditUnitsHandler)
  .route('/', csvTaxRulesHandler)
  .route('/', currenciesHandler)
  .route('/', customFieldConfigsHandler)
  .route('/', customersHandler)
  .route('/', differentialPricesHandler)
  .route('/', disputesHandler)
  .route('/', einvoicesHandler)
  .route('/', entitlementsHandler)
  .route('/', estimatesHandler)
  .route('/', eventsHandler)
  .route('/', exportsHandler)
  .route('/', featuresHandler)
  .route('/', fullExportsHandler)
  .route('/', gatewayRequestLogsHandler)
  .route('/', gatewayWebhookLogsHandler)
  .route('/', giftsHandler)
  .route('/', grantBlocksHandler)
  .route('/', hostedPagesHandler)
  .route('/', inAppSubscriptionsHandler)
  .route('/', invoicesHandler)
  .route('/', itemFamiliesHandler)
  .route('/', itemPricesHandler)
  .route('/', itemsHandler)
  .route('/', ledgerAccountBalancesHandler)
  .route('/', ledgerOperationsHandler)
  .route('/', meteredFeaturesHandler)
  .route('/', metersHandler)
  .route('/', nonSubscriptionsHandler)
  .route('/', offerEventsHandler)
  .route('/', offerFulfillmentsHandler)
  .route('/', omnichannelOneTimeOrdersHandler)
  .route('/', omnichannelSubscriptionItemsHandler)
  .route('/', omnichannelSubscriptionsHandler)
  .route('/', ordersHandler)
  .route('/', organizationDetailsHandler)
  .route('/', paymentIntentsHandler)
  .route('/', paymentScheduleSchemesHandler)
  .route('/', paymentSchedulesHandler)
  .route('/', paymentSourcesHandler)
  .route('/', paymentVouchersHandler)
  .route('/', pc2MigrationItemFamiliesHandler)
  .route('/', pc2MigrationItemPricesHandler)
  .route('/', pc2MigrationItemsHandler)
  .route('/', pc2MigrationsHandler)
  .route('/', personalizedOffersHandler)
  .route('/', portalSessionsHandler)
  .route('/', priceRampsHandler)
  .route('/', priceVariantsHandler)
  .route('/', pricingPageSessionsHandler)
  .route('/', productsHandler)
  .route('/', promotionalCreditsHandler)
  .route('/', promotionalGrantsHandler)
  .route('/', purchasesHandler)
  .route('/', quotesHandler)
  .route('/', rampsHandler)
  .route('/', recordedPurchasesHandler)
  .route('/', resourceMigrationsHandler)
  .route('/', retrySegmentsHandler)
  .route('/', rulesHandler)
  .route('/', siteMigrationDetailsHandler)
  .route('/', sitePcMetaRecordsHandler)
  .route('/', subscriptionsHandler)
  .route('/', timeMachinesHandler)
  .route('/', tokensHandler)
  .route('/', transactionsHandler)
  .route('/', unbilledChargesHandler)
  .route('/', usageEventsHandler)
  .route('/', usageFilesHandler)
  .route('/', usagesHandler)
  .route('/', variantsHandler)
  .route('/', vaultedPaymentMethodsHandler)
  .route('/', virtualBankAccountsHandler)
  .route('/', webhookEndpointsHandler)

export default app
