import { Elysia } from 'elysia'
import { findEligibleItems } from './modules/findEligibleItems'
import { sendOfferToInterestedBuyers } from './modules/sendOfferToInterestedBuyers'

export const app = new Elysia().use(findEligibleItems).use(sendOfferToInterestedBuyers)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
