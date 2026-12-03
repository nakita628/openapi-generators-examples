import { Elysia } from 'elysia'
import { accounts } from './modules/accounts'
import { apps } from './modules/apps'
import { me } from './modules/me'

export const app = new Elysia().use(accounts).use(apps).use(me)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
