import { initTRPC } from '@trpc/server'
import { AccountsRouter } from './accounts'
import { BatchPaymentsRouter } from './batch-payments'
import { BankTransactionsRouter } from './bank-transactions'
import { BankTransfersRouter } from './bank-transfers'
import { BrandingThemesRouter } from './branding-themes'
import { BudgetsRouter } from './budgets'
import { ContactsRouter } from './contacts'
import { ContactGroupsRouter } from './contact-groups'
import { CreditNotesRouter } from './credit-notes'
import { CurrenciesRouter } from './currencies'
import { ExpenseClaimsRouter } from './expense-claims'
import { InvoicesRouter } from './invoices'
import { InvoiceRemindersRouter } from './invoice-reminders'
import { ItemsRouter } from './items'
import { JournalsRouter } from './journals'
import { LinkedTransactionsRouter } from './linked-transactions'
import { ManualJournalsRouter } from './manual-journals'
import { OrganisationRouter } from './organisation'
import { OverpaymentsRouter } from './overpayments'
import { PaymentsRouter } from './payments'
import { PaymentServicesRouter } from './payment-services'
import { PrepaymentsRouter } from './prepayments'
import { PurchaseOrdersRouter } from './purchase-orders'
import { QuotesRouter } from './quotes'
import { ReceiptsRouter } from './receipts'
import { RepeatingInvoicesRouter } from './repeating-invoices'
import { ReportsRouter } from './reports'
import { SetupRouter } from './setup'
import { TaxRatesRouter } from './tax-rates'
import { TrackingCategoriesRouter } from './tracking-categories'
import { UsersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  Accounts: AccountsRouter,
  BatchPayments: BatchPaymentsRouter,
  BankTransactions: BankTransactionsRouter,
  BankTransfers: BankTransfersRouter,
  BrandingThemes: BrandingThemesRouter,
  Budgets: BudgetsRouter,
  Contacts: ContactsRouter,
  ContactGroups: ContactGroupsRouter,
  CreditNotes: CreditNotesRouter,
  Currencies: CurrenciesRouter,
  ExpenseClaims: ExpenseClaimsRouter,
  Invoices: InvoicesRouter,
  InvoiceReminders: InvoiceRemindersRouter,
  Items: ItemsRouter,
  Journals: JournalsRouter,
  LinkedTransactions: LinkedTransactionsRouter,
  ManualJournals: ManualJournalsRouter,
  Organisation: OrganisationRouter,
  Overpayments: OverpaymentsRouter,
  Payments: PaymentsRouter,
  PaymentServices: PaymentServicesRouter,
  Prepayments: PrepaymentsRouter,
  PurchaseOrders: PurchaseOrdersRouter,
  Quotes: QuotesRouter,
  Receipts: ReceiptsRouter,
  RepeatingInvoices: RepeatingInvoicesRouter,
  Reports: ReportsRouter,
  Setup: SetupRouter,
  TaxRates: TaxRatesRouter,
  TrackingCategories: TrackingCategoriesRouter,
  Users: UsersRouter,
})
