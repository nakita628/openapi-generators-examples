import { initTRPC } from '@trpc/server'
import { accountNumbersRouter } from './account-numbers'
import { accountStatementsRouter } from './account-statements'
import { accountTransfersRouter } from './account-transfers'
import { accountsRouter } from './accounts'
import { achPrenotificationsRouter } from './ach-prenotifications'
import { achTransfersRouter } from './ach-transfers'
import { cardDisputesRouter } from './card-disputes'
import { cardProfilesRouter } from './card-profiles'
import { cardsRouter } from './cards'
import { checkDepositsRouter } from './check-deposits'
import { checkTransfersRouter } from './check-transfers'
import { declinedTransactionsRouter } from './declined-transactions'
import { digitalWalletTokensRouter } from './digital-wallet-tokens'
import { documentsRouter } from './documents'
import { entitiesRouter } from './entities'
import { eventSubscriptionsRouter } from './event-subscriptions'
import { eventsRouter } from './events'
import { externalAccountsRouter } from './external-accounts'
import { filesRouter } from './files'
import { groupsRouter } from './groups'
import { inboundAchTransferReturnsRouter } from './inbound-ach-transfer-returns'
import { inboundWireDrawdownRequestsRouter } from './inbound-wire-drawdown-requests'
import { limitsRouter } from './limits'
import { oauthConnectionsRouter } from './oauth-connections'
import { pendingTransactionsRouter } from './pending-transactions'
import { realTimeDecisionsRouter } from './real-time-decisions'
import { routingNumbersRouter } from './routing-numbers'
import { simulationsRouter } from './simulations'
import { transactionsRouter } from './transactions'
import { wireDrawdownRequestsRouter } from './wire-drawdown-requests'
import { wireTransfersRouter } from './wire-transfers'

const t = initTRPC.create()

export const appRouter = t.router({
  accountNumbers: accountNumbersRouter,
  accountStatements: accountStatementsRouter,
  accountTransfers: accountTransfersRouter,
  accounts: accountsRouter,
  achPrenotifications: achPrenotificationsRouter,
  achTransfers: achTransfersRouter,
  cardDisputes: cardDisputesRouter,
  cardProfiles: cardProfilesRouter,
  cards: cardsRouter,
  checkDeposits: checkDepositsRouter,
  checkTransfers: checkTransfersRouter,
  declinedTransactions: declinedTransactionsRouter,
  digitalWalletTokens: digitalWalletTokensRouter,
  documents: documentsRouter,
  entities: entitiesRouter,
  eventSubscriptions: eventSubscriptionsRouter,
  events: eventsRouter,
  externalAccounts: externalAccountsRouter,
  files: filesRouter,
  groups: groupsRouter,
  inboundAchTransferReturns: inboundAchTransferReturnsRouter,
  inboundWireDrawdownRequests: inboundWireDrawdownRequestsRouter,
  limits: limitsRouter,
  oauthConnections: oauthConnectionsRouter,
  pendingTransactions: pendingTransactionsRouter,
  realTimeDecisions: realTimeDecisionsRouter,
  routingNumbers: routingNumbersRouter,
  simulations: simulationsRouter,
  transactions: transactionsRouter,
  wireDrawdownRequests: wireDrawdownRequestsRouter,
  wireTransfers: wireTransfersRouter,
})
