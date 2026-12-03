import { Hono } from 'hono'
import {
  _3dsecureHandler,
  amlHandler,
  attachmentsHandler,
  authenticationOptionsHandler,
  authenticationTokensHandler,
  bankAccountsHandler,
  blocklistsHandler,
  couponsHandler,
  couponsRedemptionsHandler,
  credentialsHandler,
  customFieldsHandler,
  customerTimelineCustomEventsHandler,
  customerTimelineEventsHandler,
  customersHandler,
  digitalWalletsHandler,
  disputesHandler,
  filesHandler,
  invoicesHandler,
  kycDocumentsHandler,
  kycRequestsHandler,
  passwordTokensHandler,
  paymentCardsHandler,
  paymentInstrumentsHandler,
  payoutsHandler,
  paypalAccountsHandler,
  plansHandler,
  productsHandler,
  readyToPayHandler,
  searchHandler,
  shippingZonesHandler,
  subscriptionCancellationsHandler,
  subscriptionReactivationsHandler,
  subscriptionsHandler,
  tagsHandler,
  tokensHandler,
  transactionsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', _3dsecureHandler)
  .route('/', amlHandler)
  .route('/', attachmentsHandler)
  .route('/', authenticationOptionsHandler)
  .route('/', authenticationTokensHandler)
  .route('/', bankAccountsHandler)
  .route('/', blocklistsHandler)
  .route('/', couponsHandler)
  .route('/', couponsRedemptionsHandler)
  .route('/', credentialsHandler)
  .route('/', customFieldsHandler)
  .route('/', customerTimelineCustomEventsHandler)
  .route('/', customerTimelineEventsHandler)
  .route('/', customersHandler)
  .route('/', digitalWalletsHandler)
  .route('/', disputesHandler)
  .route('/', filesHandler)
  .route('/', invoicesHandler)
  .route('/', kycDocumentsHandler)
  .route('/', kycRequestsHandler)
  .route('/', passwordTokensHandler)
  .route('/', paymentCardsHandler)
  .route('/', paymentInstrumentsHandler)
  .route('/', payoutsHandler)
  .route('/', paypalAccountsHandler)
  .route('/', plansHandler)
  .route('/', productsHandler)
  .route('/', readyToPayHandler)
  .route('/', searchHandler)
  .route('/', shippingZonesHandler)
  .route('/', subscriptionCancellationsHandler)
  .route('/', subscriptionReactivationsHandler)
  .route('/', subscriptionsHandler)
  .route('/', tagsHandler)
  .route('/', tokensHandler)
  .route('/', transactionsHandler)

export default app
