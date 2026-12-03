import { Elysia } from 'elysia'
import { confirmthirdparty } from './modules/confirmthirdparty'
import { declinethirdparty } from './modules/declinethirdparty'
import { payout } from './modules/payout'
import { storedetail } from './modules/storedetail'
import { storedetailandsubmitthirdparty } from './modules/storedetailandsubmitthirdparty'
import { submitthirdparty } from './modules/submitthirdparty'

export const app = new Elysia()
  .use(confirmthirdparty)
  .use(declinethirdparty)
  .use(payout)
  .use(storedetail)
  .use(storedetailandsubmitthirdparty)
  .use(submitthirdparty)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
