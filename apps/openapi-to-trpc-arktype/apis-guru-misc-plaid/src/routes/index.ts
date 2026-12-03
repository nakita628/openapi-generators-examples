import { initTRPC } from '@trpc/server'
import { accountsRouter } from './accounts'
import { applicationRouter } from './application'
import { assetReportRouter } from './asset-report'
import { authRouter } from './auth'
import { bankTransferRouter } from './bank-transfer'
import { betaRouter } from './beta'
import { categoriesRouter } from './categories'
import { creditRouter } from './credit'
import { dashboardUserRouter } from './dashboard-user'
import { depositSwitchRouter } from './deposit-switch'
import { employersRouter } from './employers'
import { employmentRouter } from './employment'
import { fdxRouter } from './fdx'
import { identityRouter } from './identity'
import { identityVerificationRouter } from './identity-verification'
import { incomeRouter } from './income'
import { institutionsRouter } from './institutions'
import { investmentsRouter } from './investments'
import { itemRouter } from './item'
import { liabilitiesRouter } from './liabilities'
import { linkRouter } from './link'
import { linkDeliveryRouter } from './link-delivery'
import { partnerRouter } from './partner'
import { paymentInitiationRouter } from './payment-initiation'
import { paymentProfileRouter } from './payment-profile'
import { processorRouter } from './processor'
import { sandboxRouter } from './sandbox'
import { signalRouter } from './signal'
import { transactionsRouter } from './transactions'
import { transferRouter } from './transfer'
import { userRouter } from './user'
import { walletRouter } from './wallet'
import { watchlistScreeningRouter } from './watchlist-screening'
import { webhookVerificationKeyRouter } from './webhook-verification-key'

const t = initTRPC.create()

export const appRouter = t.router({
  accounts: accountsRouter,
  application: applicationRouter,
  assetReport: assetReportRouter,
  auth: authRouter,
  bankTransfer: bankTransferRouter,
  beta: betaRouter,
  categories: categoriesRouter,
  credit: creditRouter,
  dashboardUser: dashboardUserRouter,
  depositSwitch: depositSwitchRouter,
  employers: employersRouter,
  employment: employmentRouter,
  fdx: fdxRouter,
  identity: identityRouter,
  identityVerification: identityVerificationRouter,
  income: incomeRouter,
  institutions: institutionsRouter,
  investments: investmentsRouter,
  item: itemRouter,
  liabilities: liabilitiesRouter,
  link: linkRouter,
  linkDelivery: linkDeliveryRouter,
  partner: partnerRouter,
  paymentInitiation: paymentInitiationRouter,
  paymentProfile: paymentProfileRouter,
  processor: processorRouter,
  sandbox: sandboxRouter,
  signal: signalRouter,
  transactions: transactionsRouter,
  transfer: transferRouter,
  user: userRouter,
  wallet: walletRouter,
  watchlistScreening: watchlistScreeningRouter,
  webhookVerificationKey: webhookVerificationKeyRouter,
})
