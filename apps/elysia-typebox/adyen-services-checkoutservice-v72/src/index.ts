import { Elysia } from 'elysia'
import { applepay } from './modules/applepay'
import { cancels } from './modules/cancels'
import { carddetails } from './modules/carddetails'
import { donationcampaigns } from './modules/donationcampaigns'
import { donations } from './modules/donations'
import { forward } from './modules/forward'
import { orders } from './modules/orders'
import { originkeys } from './modules/originkeys'
import { paymentlinks } from './modules/paymentlinks'
import { paymentmethods } from './modules/paymentmethods'
import { payments } from './modules/payments'
import { paypal } from './modules/paypal'
import { sessions } from './modules/sessions'
import { storedpaymentmethods } from './modules/storedpaymentmethods'
import { calculatetax } from './modules/calculatetax'
import { validateshopperid } from './modules/validateshopperid'
import { verifyshoppertaxidentification } from './modules/verifyshoppertaxidentification'

export const app = new Elysia()
  .use(applepay)
  .use(cancels)
  .use(carddetails)
  .use(donationcampaigns)
  .use(donations)
  .use(forward)
  .use(orders)
  .use(originkeys)
  .use(paymentlinks)
  .use(paymentmethods)
  .use(payments)
  .use(paypal)
  .use(sessions)
  .use(storedpaymentmethods)
  .use(calculatetax)
  .use(validateshopperid)
  .use(verifyshoppertaxidentification)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
