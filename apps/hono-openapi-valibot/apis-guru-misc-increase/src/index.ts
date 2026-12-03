import { Hono } from 'hono'
import {
  accountNumbersHandler,
  accountStatementsHandler,
  accountTransfersHandler,
  accountsHandler,
  achPrenotificationsHandler,
  achTransfersHandler,
  cardDisputesHandler,
  cardProfilesHandler,
  cardsHandler,
  checkDepositsHandler,
  checkTransfersHandler,
  declinedTransactionsHandler,
  digitalWalletTokensHandler,
  documentsHandler,
  entitiesHandler,
  eventSubscriptionsHandler,
  eventsHandler,
  externalAccountsHandler,
  filesHandler,
  groupsHandler,
  inboundAchTransferReturnsHandler,
  inboundWireDrawdownRequestsHandler,
  limitsHandler,
  oauthConnectionsHandler,
  pendingTransactionsHandler,
  realTimeDecisionsHandler,
  routingNumbersHandler,
  simulationsHandler,
  transactionsHandler,
  wireDrawdownRequestsHandler,
  wireTransfersHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountNumbersHandler)
  .route('/', accountStatementsHandler)
  .route('/', accountTransfersHandler)
  .route('/', accountsHandler)
  .route('/', achPrenotificationsHandler)
  .route('/', achTransfersHandler)
  .route('/', cardDisputesHandler)
  .route('/', cardProfilesHandler)
  .route('/', cardsHandler)
  .route('/', checkDepositsHandler)
  .route('/', checkTransfersHandler)
  .route('/', declinedTransactionsHandler)
  .route('/', digitalWalletTokensHandler)
  .route('/', documentsHandler)
  .route('/', entitiesHandler)
  .route('/', eventSubscriptionsHandler)
  .route('/', eventsHandler)
  .route('/', externalAccountsHandler)
  .route('/', filesHandler)
  .route('/', groupsHandler)
  .route('/', inboundAchTransferReturnsHandler)
  .route('/', inboundWireDrawdownRequestsHandler)
  .route('/', limitsHandler)
  .route('/', oauthConnectionsHandler)
  .route('/', pendingTransactionsHandler)
  .route('/', realTimeDecisionsHandler)
  .route('/', routingNumbersHandler)
  .route('/', simulationsHandler)
  .route('/', transactionsHandler)
  .route('/', wireDrawdownRequestsHandler)
  .route('/', wireTransfersHandler)

export default app
