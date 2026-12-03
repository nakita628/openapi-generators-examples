import { initTRPC } from '@trpc/server'
import { _3dsecureRouter } from './3dsecure'
import { amlRouter } from './aml'
import { attachmentsRouter } from './attachments'
import { authenticationOptionsRouter } from './authentication-options'
import { authenticationTokensRouter } from './authentication-tokens'
import { bankAccountsRouter } from './bank-accounts'
import { blocklistsRouter } from './blocklists'
import { couponsRouter } from './coupons'
import { couponsRedemptionsRouter } from './coupons-redemptions'
import { credentialsRouter } from './credentials'
import { customFieldsRouter } from './custom-fields'
import { customerTimelineCustomEventsRouter } from './customer-timeline-custom-events'
import { customerTimelineEventsRouter } from './customer-timeline-events'
import { customersRouter } from './customers'
import { digitalWalletsRouter } from './digital-wallets'
import { disputesRouter } from './disputes'
import { filesRouter } from './files'
import { invoicesRouter } from './invoices'
import { kycDocumentsRouter } from './kyc-documents'
import { kycRequestsRouter } from './kyc-requests'
import { passwordTokensRouter } from './password-tokens'
import { paymentCardsRouter } from './payment-cards'
import { paymentInstrumentsRouter } from './payment-instruments'
import { payoutsRouter } from './payouts'
import { paypalAccountsRouter } from './paypal-accounts'
import { plansRouter } from './plans'
import { productsRouter } from './products'
import { readyToPayRouter } from './ready-to-pay'
import { searchRouter } from './search'
import { shippingZonesRouter } from './shipping-zones'
import { subscriptionCancellationsRouter } from './subscription-cancellations'
import { subscriptionReactivationsRouter } from './subscription-reactivations'
import { subscriptionsRouter } from './subscriptions'
import { tagsRouter } from './tags'
import { tokensRouter } from './tokens'
import { transactionsRouter } from './transactions'

const t = initTRPC.create()

export const appRouter = t.router({
  _3dsecure: _3dsecureRouter,
  aml: amlRouter,
  attachments: attachmentsRouter,
  authenticationOptions: authenticationOptionsRouter,
  authenticationTokens: authenticationTokensRouter,
  bankAccounts: bankAccountsRouter,
  blocklists: blocklistsRouter,
  coupons: couponsRouter,
  couponsRedemptions: couponsRedemptionsRouter,
  credentials: credentialsRouter,
  customFields: customFieldsRouter,
  customerTimelineCustomEvents: customerTimelineCustomEventsRouter,
  customerTimelineEvents: customerTimelineEventsRouter,
  customers: customersRouter,
  digitalWallets: digitalWalletsRouter,
  disputes: disputesRouter,
  files: filesRouter,
  invoices: invoicesRouter,
  kycDocuments: kycDocumentsRouter,
  kycRequests: kycRequestsRouter,
  passwordTokens: passwordTokensRouter,
  paymentCards: paymentCardsRouter,
  paymentInstruments: paymentInstrumentsRouter,
  payouts: payoutsRouter,
  paypalAccounts: paypalAccountsRouter,
  plans: plansRouter,
  products: productsRouter,
  readyToPay: readyToPayRouter,
  search: searchRouter,
  shippingZones: shippingZonesRouter,
  subscriptionCancellations: subscriptionCancellationsRouter,
  subscriptionReactivations: subscriptionReactivationsRouter,
  subscriptions: subscriptionsRouter,
  tags: tagsRouter,
  tokens: tokensRouter,
  transactions: transactionsRouter,
})
