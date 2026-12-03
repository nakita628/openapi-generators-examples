import { initTRPC } from '@trpc/server'
import { applePayRouter } from './apple-pay'
import { cancelsRouter } from './cancels'
import { cardDetailsRouter } from './card-details'
import { donationCampaignsRouter } from './donation-campaigns'
import { donationsRouter } from './donations'
import { forwardRouter } from './forward'
import { ordersRouter } from './orders'
import { originKeysRouter } from './origin-keys'
import { paymentLinksRouter } from './payment-links'
import { paymentMethodsRouter } from './payment-methods'
import { paymentsRouter } from './payments'
import { paypalRouter } from './paypal'
import { sessionsRouter } from './sessions'
import { storedPaymentMethodsRouter } from './stored-payment-methods'
import { calculateTaxRouter } from './calculate-tax'
import { validateShopperIdRouter } from './validate-shopper-id'
import { verifyShopperTaxIdentificationRouter } from './verify-shopper-tax-identification'

const t = initTRPC.create()

export const appRouter = t.router({
  applePay: applePayRouter,
  cancels: cancelsRouter,
  cardDetails: cardDetailsRouter,
  donationCampaigns: donationCampaignsRouter,
  donations: donationsRouter,
  forward: forwardRouter,
  orders: ordersRouter,
  originKeys: originKeysRouter,
  paymentLinks: paymentLinksRouter,
  paymentMethods: paymentMethodsRouter,
  payments: paymentsRouter,
  paypal: paypalRouter,
  sessions: sessionsRouter,
  storedPaymentMethods: storedPaymentMethodsRouter,
  calculateTax: calculateTaxRouter,
  validateShopperId: validateShopperIdRouter,
  verifyShopperTaxIdentification: verifyShopperTaxIdentificationRouter,
})
