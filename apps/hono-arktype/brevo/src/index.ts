import { Hono } from 'hono'
import {
  accountHandler,
  automationHandler,
  categoriesHandler,
  companiesHandler,
  contactsHandler,
  conversationsHandler,
  corporateHandler,
  couponCollectionsHandler,
  couponsHandler,
  crmHandler,
  ecommerceHandler,
  emailCampaignsHandler,
  eventsHandler,
  feedsHandler,
  inboundHandler,
  loyaltyHandler,
  objectsHandler,
  ordersHandler,
  organizationHandler,
  paymentsHandler,
  processesHandler,
  productsHandler,
  sendersHandler,
  smsCampaignsHandler,
  smtpHandler,
  transactionalSmsHandler,
  walletHandler,
  webhooksHandler,
  whatsappHandler,
  whatsappCampaignsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountHandler)
  .route('/', automationHandler)
  .route('/', categoriesHandler)
  .route('/', companiesHandler)
  .route('/', contactsHandler)
  .route('/', conversationsHandler)
  .route('/', corporateHandler)
  .route('/', couponCollectionsHandler)
  .route('/', couponsHandler)
  .route('/', crmHandler)
  .route('/', ecommerceHandler)
  .route('/', emailCampaignsHandler)
  .route('/', eventsHandler)
  .route('/', feedsHandler)
  .route('/', inboundHandler)
  .route('/', loyaltyHandler)
  .route('/', objectsHandler)
  .route('/', ordersHandler)
  .route('/', organizationHandler)
  .route('/', paymentsHandler)
  .route('/', processesHandler)
  .route('/', productsHandler)
  .route('/', sendersHandler)
  .route('/', smsCampaignsHandler)
  .route('/', smtpHandler)
  .route('/', transactionalSmsHandler)
  .route('/', walletHandler)
  .route('/', webhooksHandler)
  .route('/', whatsappHandler)
  .route('/', whatsappCampaignsHandler)

export default app
