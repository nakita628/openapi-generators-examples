import { Elysia } from 'elysia'
import { platform } from './modules/platform'
import { publicModule } from './modules/public'
import { survey } from './modules/survey'
import { api } from './modules/api'
import { accounts } from './modules/accounts'

export const app = new Elysia().use(platform).use(publicModule).use(survey).use(api).use(accounts)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
