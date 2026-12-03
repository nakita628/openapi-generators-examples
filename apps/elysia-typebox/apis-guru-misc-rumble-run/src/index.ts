import { Elysia } from 'elysia'
import { account } from './modules/account'
import { exportModule } from './modules/export'
import { org } from './modules/org'
import { releases } from './modules/releases'

export const app = new Elysia().use(account).use(exportModule).use(org).use(releases)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
