import { Hono } from 'hono'
import {
  accountHoldersHandler,
  balanceAccountsHandler,
  balancePlatformsHandler,
  cardordersHandler,
  grantAccountsHandler,
  grantOffersHandler,
  mandatesHandler,
  networkTokensHandler,
  paymentInstrumentGroupsHandler,
  paymentInstrumentsHandler,
  pinsHandler,
  publicKeyHandler,
  registeredDevicesHandler,
  scaAssociationsHandler,
  scaDevicesHandler,
  transactionRulesHandler,
  transferRoutesHandler,
  validateBankAccountIdentificationHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountHoldersHandler)
  .route('/', balanceAccountsHandler)
  .route('/', balancePlatformsHandler)
  .route('/', cardordersHandler)
  .route('/', grantAccountsHandler)
  .route('/', grantOffersHandler)
  .route('/', mandatesHandler)
  .route('/', networkTokensHandler)
  .route('/', paymentInstrumentGroupsHandler)
  .route('/', paymentInstrumentsHandler)
  .route('/', pinsHandler)
  .route('/', publicKeyHandler)
  .route('/', registeredDevicesHandler)
  .route('/', scaAssociationsHandler)
  .route('/', scaDevicesHandler)
  .route('/', transactionRulesHandler)
  .route('/', transferRoutesHandler)
  .route('/', validateBankAccountIdentificationHandler)

export default app
