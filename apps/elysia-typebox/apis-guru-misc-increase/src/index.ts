import { Elysia } from 'elysia'
import { accountNumbers } from './modules/accountNumbers'
import { accountStatements } from './modules/accountStatements'
import { accountTransfers } from './modules/accountTransfers'
import { accounts } from './modules/accounts'
import { achPrenotifications } from './modules/achPrenotifications'
import { achTransfers } from './modules/achTransfers'
import { cardDisputes } from './modules/cardDisputes'
import { cardProfiles } from './modules/cardProfiles'
import { cards } from './modules/cards'
import { checkDeposits } from './modules/checkDeposits'
import { checkTransfers } from './modules/checkTransfers'
import { declinedTransactions } from './modules/declinedTransactions'
import { digitalWalletTokens } from './modules/digitalWalletTokens'
import { documents } from './modules/documents'
import { entities } from './modules/entities'
import { eventSubscriptions } from './modules/eventSubscriptions'
import { events } from './modules/events'
import { externalAccounts } from './modules/externalAccounts'
import { files } from './modules/files'
import { groups } from './modules/groups'
import { inboundAchTransferReturns } from './modules/inboundAchTransferReturns'
import { inboundWireDrawdownRequests } from './modules/inboundWireDrawdownRequests'
import { limits } from './modules/limits'
import { oauthConnections } from './modules/oauthConnections'
import { pendingTransactions } from './modules/pendingTransactions'
import { realTimeDecisions } from './modules/realTimeDecisions'
import { routingNumbers } from './modules/routingNumbers'
import { simulations } from './modules/simulations'
import { transactions } from './modules/transactions'
import { wireDrawdownRequests } from './modules/wireDrawdownRequests'
import { wireTransfers } from './modules/wireTransfers'

export const app = new Elysia()
  .use(accountNumbers)
  .use(accountStatements)
  .use(accountTransfers)
  .use(accounts)
  .use(achPrenotifications)
  .use(achTransfers)
  .use(cardDisputes)
  .use(cardProfiles)
  .use(cards)
  .use(checkDeposits)
  .use(checkTransfers)
  .use(declinedTransactions)
  .use(digitalWalletTokens)
  .use(documents)
  .use(entities)
  .use(eventSubscriptions)
  .use(events)
  .use(externalAccounts)
  .use(files)
  .use(groups)
  .use(inboundAchTransferReturns)
  .use(inboundWireDrawdownRequests)
  .use(limits)
  .use(oauthConnections)
  .use(pendingTransactions)
  .use(realTimeDecisions)
  .use(routingNumbers)
  .use(simulations)
  .use(transactions)
  .use(wireDrawdownRequests)
  .use(wireTransfers)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
