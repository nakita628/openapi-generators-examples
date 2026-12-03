import { Elysia } from 'elysia'
import { advertisingEligibility } from './modules/advertisingEligibility'
import { customPolicy } from './modules/customPolicy'
import { fulfillmentPolicy } from './modules/fulfillmentPolicy'
import { kyc } from './modules/kyc'
import { paymentPolicy } from './modules/paymentPolicy'
import { paymentsProgram } from './modules/paymentsProgram'
import { privilege } from './modules/privilege'
import { program } from './modules/program'
import { rateTable } from './modules/rateTable'
import { returnPolicy } from './modules/returnPolicy'
import { salesTax } from './modules/salesTax'
import { subscription } from './modules/subscription'

export const app = new Elysia()
  .use(advertisingEligibility)
  .use(customPolicy)
  .use(fulfillmentPolicy)
  .use(kyc)
  .use(paymentPolicy)
  .use(paymentsProgram)
  .use(privilege)
  .use(program)
  .use(rateTable)
  .use(returnPolicy)
  .use(salesTax)
  .use(subscription)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
