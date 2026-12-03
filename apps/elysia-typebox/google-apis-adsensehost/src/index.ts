import { Elysia } from 'elysia'
import { accounts } from './modules/accounts'
import { adclients } from './modules/adclients'
import { associationsessions } from './modules/associationsessions'
import { reports } from './modules/reports'

export const app = new Elysia().use(accounts).use(adclients).use(associationsessions).use(reports)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
