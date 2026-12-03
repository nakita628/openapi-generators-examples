import { Hono } from 'hono'
import {
  rootHandler,
  accountHandler,
  adjustmentsHandler,
  checkoutDomainsHandler,
  clientTokensHandler,
  countriesHandler,
  currenciesHandler,
  customersHandler,
  discountGroupsHandler,
  discountsHandler,
  eventTypesHandler,
  eventsHandler,
  ipsHandler,
  metricsHandler,
  notificationSettingsHandler,
  notificationsHandler,
  pricesHandler,
  pricingPreviewHandler,
  productsHandler,
  reportsHandler,
  settingsHandler,
  simulationTypesHandler,
  simulationsHandler,
  subscriptionsHandler,
  transactionsHandler,
  verificationsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', accountHandler)
  .route('/', adjustmentsHandler)
  .route('/', checkoutDomainsHandler)
  .route('/', clientTokensHandler)
  .route('/', countriesHandler)
  .route('/', currenciesHandler)
  .route('/', customersHandler)
  .route('/', discountGroupsHandler)
  .route('/', discountsHandler)
  .route('/', eventTypesHandler)
  .route('/', eventsHandler)
  .route('/', ipsHandler)
  .route('/', metricsHandler)
  .route('/', notificationSettingsHandler)
  .route('/', notificationsHandler)
  .route('/', pricesHandler)
  .route('/', pricingPreviewHandler)
  .route('/', productsHandler)
  .route('/', reportsHandler)
  .route('/', settingsHandler)
  .route('/', simulationTypesHandler)
  .route('/', simulationsHandler)
  .route('/', subscriptionsHandler)
  .route('/', transactionsHandler)
  .route('/', verificationsHandler)

export default app
