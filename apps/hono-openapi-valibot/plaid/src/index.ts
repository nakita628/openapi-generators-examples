import { Hono } from 'hono'
import {
  accountsHandler,
  applicationHandler,
  assetReportHandler,
  authHandler,
  bankTransferHandler,
  beaconHandler,
  betaHandler,
  businessVerificationHandler,
  cashflowReportHandler,
  categoriesHandler,
  consentHandler,
  consumerReportHandler,
  craHandler,
  creditHandler,
  dashboardUserHandler,
  employersHandler,
  employmentHandler,
  fdxHandler,
  identityHandler,
  identityVerificationHandler,
  incomeHandler,
  institutionsHandler,
  investmentsHandler,
  issuesHandler,
  itemHandler,
  liabilitiesHandler,
  linkHandler,
  networkHandler,
  oauthHandler,
  partnerHandler,
  paymentInitiationHandler,
  paymentProfileHandler,
  processorHandler,
  profileHandler,
  protectHandler,
  sandboxHandler,
  sessionHandler,
  signalHandler,
  statementsHandler,
  transactionsHandler,
  transferHandler,
  userHandler,
  userAccountHandler,
  walletHandler,
  watchlistScreeningHandler,
  webhookVerificationKeyHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountsHandler)
  .route('/', applicationHandler)
  .route('/', assetReportHandler)
  .route('/', authHandler)
  .route('/', bankTransferHandler)
  .route('/', beaconHandler)
  .route('/', betaHandler)
  .route('/', businessVerificationHandler)
  .route('/', cashflowReportHandler)
  .route('/', categoriesHandler)
  .route('/', consentHandler)
  .route('/', consumerReportHandler)
  .route('/', craHandler)
  .route('/', creditHandler)
  .route('/', dashboardUserHandler)
  .route('/', employersHandler)
  .route('/', employmentHandler)
  .route('/', fdxHandler)
  .route('/', identityHandler)
  .route('/', identityVerificationHandler)
  .route('/', incomeHandler)
  .route('/', institutionsHandler)
  .route('/', investmentsHandler)
  .route('/', issuesHandler)
  .route('/', itemHandler)
  .route('/', liabilitiesHandler)
  .route('/', linkHandler)
  .route('/', networkHandler)
  .route('/', oauthHandler)
  .route('/', partnerHandler)
  .route('/', paymentInitiationHandler)
  .route('/', paymentProfileHandler)
  .route('/', processorHandler)
  .route('/', profileHandler)
  .route('/', protectHandler)
  .route('/', sandboxHandler)
  .route('/', sessionHandler)
  .route('/', signalHandler)
  .route('/', statementsHandler)
  .route('/', transactionsHandler)
  .route('/', transferHandler)
  .route('/', userHandler)
  .route('/', userAccountHandler)
  .route('/', walletHandler)
  .route('/', watchlistScreeningHandler)
  .route('/', webhookVerificationKeyHandler)

export default app
