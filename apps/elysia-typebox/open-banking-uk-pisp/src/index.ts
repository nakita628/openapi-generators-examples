import { Elysia } from 'elysia'
import { domesticPaymentConsents } from './modules/domesticPaymentConsents'
import { domesticPayments } from './modules/domesticPayments'
import { domesticScheduledPaymentConsents } from './modules/domesticScheduledPaymentConsents'
import { domesticScheduledPayments } from './modules/domesticScheduledPayments'
import { domesticStandingOrderConsents } from './modules/domesticStandingOrderConsents'
import { domesticStandingOrders } from './modules/domesticStandingOrders'
import { filePaymentConsents } from './modules/filePaymentConsents'
import { filePayments } from './modules/filePayments'
import { internationalPaymentConsents } from './modules/internationalPaymentConsents'
import { internationalPayments } from './modules/internationalPayments'
import { internationalScheduledPaymentConsents } from './modules/internationalScheduledPaymentConsents'
import { internationalScheduledPayments } from './modules/internationalScheduledPayments'
import { internationalStandingOrderConsents } from './modules/internationalStandingOrderConsents'
import { internationalStandingOrders } from './modules/internationalStandingOrders'

export const app = new Elysia()
  .use(domesticPaymentConsents)
  .use(domesticPayments)
  .use(domesticScheduledPaymentConsents)
  .use(domesticScheduledPayments)
  .use(domesticStandingOrderConsents)
  .use(domesticStandingOrders)
  .use(filePaymentConsents)
  .use(filePayments)
  .use(internationalPaymentConsents)
  .use(internationalPayments)
  .use(internationalScheduledPaymentConsents)
  .use(internationalScheduledPayments)
  .use(internationalStandingOrderConsents)
  .use(internationalStandingOrders)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
