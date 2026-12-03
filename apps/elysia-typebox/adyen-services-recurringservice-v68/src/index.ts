import { Elysia } from 'elysia'
import { createpermit } from './modules/createpermit'
import { disable } from './modules/disable'
import { disablepermit } from './modules/disablepermit'
import { listrecurringdetails } from './modules/listrecurringdetails'
import { notifyshopper } from './modules/notifyshopper'
import { scheduleaccountupdater } from './modules/scheduleaccountupdater'

export const app = new Elysia()
  .use(createpermit)
  .use(disable)
  .use(disablepermit)
  .use(listrecurringdetails)
  .use(notifyshopper)
  .use(scheduleaccountupdater)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
