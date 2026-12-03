import { Elysia } from 'elysia'
import { country } from './modules/country'
import { help } from './modules/help'
import { report } from './modules/report'
import { totals } from './modules/totals'

export const app = new Elysia().use(country).use(help).use(report).use(totals)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
