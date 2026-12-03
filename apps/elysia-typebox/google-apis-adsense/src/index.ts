import { Elysia } from 'elysia'
import { accounts } from './modules/accounts'
import { adclients } from './modules/adclients'
import { alerts } from './modules/alerts'
import { metadata } from './modules/metadata'
import { payments } from './modules/payments'
import { reports } from './modules/reports'
import { savedadstyles } from './modules/savedadstyles'

export const app = new Elysia()
  .use(accounts)
  .use(adclients)
  .use(alerts)
  .use(metadata)
  .use(payments)
  .use(reports)
  .use(savedadstyles)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
