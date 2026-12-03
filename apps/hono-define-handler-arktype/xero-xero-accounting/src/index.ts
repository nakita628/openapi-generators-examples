import { Hono } from 'hono'
import {
  accountsHandler,
  bankTransactionsHandler,
  bankTransfersHandler,
  batchPaymentsHandler,
  brandingThemesHandler,
  budgetsHandler,
  contactGroupsHandler,
  contactsHandler,
  creditNotesHandler,
  currenciesHandler,
  expenseClaimsHandler,
  invoiceRemindersHandler,
  invoicesHandler,
  itemsHandler,
  journalsHandler,
  linkedTransactionsHandler,
  manualJournalsHandler,
  organisationHandler,
  overpaymentsHandler,
  paymentServicesHandler,
  paymentsHandler,
  prepaymentsHandler,
  purchaseOrdersHandler,
  quotesHandler,
  receiptsHandler,
  repeatingInvoicesHandler,
  reportsHandler,
  setupHandler,
  taxRatesHandler,
  trackingCategoriesHandler,
  usersHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountsHandler)
  .route('/', bankTransactionsHandler)
  .route('/', bankTransfersHandler)
  .route('/', batchPaymentsHandler)
  .route('/', brandingThemesHandler)
  .route('/', budgetsHandler)
  .route('/', contactGroupsHandler)
  .route('/', contactsHandler)
  .route('/', creditNotesHandler)
  .route('/', currenciesHandler)
  .route('/', expenseClaimsHandler)
  .route('/', invoiceRemindersHandler)
  .route('/', invoicesHandler)
  .route('/', itemsHandler)
  .route('/', journalsHandler)
  .route('/', linkedTransactionsHandler)
  .route('/', manualJournalsHandler)
  .route('/', organisationHandler)
  .route('/', overpaymentsHandler)
  .route('/', paymentServicesHandler)
  .route('/', paymentsHandler)
  .route('/', prepaymentsHandler)
  .route('/', purchaseOrdersHandler)
  .route('/', quotesHandler)
  .route('/', receiptsHandler)
  .route('/', repeatingInvoicesHandler)
  .route('/', reportsHandler)
  .route('/', setupHandler)
  .route('/', taxRatesHandler)
  .route('/', trackingCategoriesHandler)
  .route('/', usersHandler)

export default app
