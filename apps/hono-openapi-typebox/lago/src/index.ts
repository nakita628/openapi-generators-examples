import { Hono } from 'hono'
import {
  webhooksHandler,
  activityLogsHandler,
  addOnsHandler,
  analyticsHandler,
  apiLogsHandler,
  appliedCouponsHandler,
  billableMetricsHandler,
  billingEntitiesHandler,
  couponsHandler,
  creditNotesHandler,
  customersHandler,
  eventsHandler,
  featuresHandler,
  feesHandler,
  invoicesHandler,
  orderFormsHandler,
  ordersHandler,
  organizationsHandler,
  paymentReceiptsHandler,
  paymentRequestsHandler,
  paymentsHandler,
  plansHandler,
  quoteVersionsHandler,
  quotesHandler,
  subscriptionsHandler,
  taxesHandler,
  usageAttributionTypesHandler,
  walletTransactionsHandler,
  walletsHandler,
  webhookEndpointsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', webhooksHandler)
  .route('/', activityLogsHandler)
  .route('/', addOnsHandler)
  .route('/', analyticsHandler)
  .route('/', apiLogsHandler)
  .route('/', appliedCouponsHandler)
  .route('/', billableMetricsHandler)
  .route('/', billingEntitiesHandler)
  .route('/', couponsHandler)
  .route('/', creditNotesHandler)
  .route('/', customersHandler)
  .route('/', eventsHandler)
  .route('/', featuresHandler)
  .route('/', feesHandler)
  .route('/', invoicesHandler)
  .route('/', orderFormsHandler)
  .route('/', ordersHandler)
  .route('/', organizationsHandler)
  .route('/', paymentReceiptsHandler)
  .route('/', paymentRequestsHandler)
  .route('/', paymentsHandler)
  .route('/', plansHandler)
  .route('/', quoteVersionsHandler)
  .route('/', quotesHandler)
  .route('/', subscriptionsHandler)
  .route('/', taxesHandler)
  .route('/', usageAttributionTypesHandler)
  .route('/', walletTransactionsHandler)
  .route('/', walletsHandler)
  .route('/', webhookEndpointsHandler)

export default app
