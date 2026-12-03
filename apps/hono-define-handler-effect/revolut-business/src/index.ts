import { Hono } from 'hono'
import {
  accountNameValidationHandler,
  accountingCategoriesHandler,
  accountsHandler,
  analyticsHandler,
  cardInvitationsHandler,
  cardsHandler,
  counterpartiesHandler,
  counterpartyHandler,
  departmentsHandler,
  exchangeHandler,
  exchangeReasonsHandler,
  expensesHandler,
  labelGroupsHandler,
  payHandler,
  paymentDraftsHandler,
  payoutLinksHandler,
  rateHandler,
  rolesHandler,
  sandboxHandler,
  taxRatesHandler,
  teamMembersHandler,
  transactionHandler,
  transactionsHandler,
  transferHandler,
  transferReasonsHandler,
  webhookHandler,
  webhooksHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountNameValidationHandler)
  .route('/', accountingCategoriesHandler)
  .route('/', accountsHandler)
  .route('/', analyticsHandler)
  .route('/', cardInvitationsHandler)
  .route('/', cardsHandler)
  .route('/', counterpartiesHandler)
  .route('/', counterpartyHandler)
  .route('/', departmentsHandler)
  .route('/', exchangeHandler)
  .route('/', exchangeReasonsHandler)
  .route('/', expensesHandler)
  .route('/', labelGroupsHandler)
  .route('/', payHandler)
  .route('/', paymentDraftsHandler)
  .route('/', payoutLinksHandler)
  .route('/', rateHandler)
  .route('/', rolesHandler)
  .route('/', sandboxHandler)
  .route('/', taxRatesHandler)
  .route('/', teamMembersHandler)
  .route('/', transactionHandler)
  .route('/', transactionsHandler)
  .route('/', transferHandler)
  .route('/', transferReasonsHandler)
  .route('/', webhookHandler)
  .route('/', webhooksHandler)

export default app
