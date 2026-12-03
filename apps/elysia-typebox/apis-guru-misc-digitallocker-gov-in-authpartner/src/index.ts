import { Elysia } from 'elysia'
import { account } from './modules/account'
import { oauth2 } from './modules/oauth2'
import { signup } from './modules/signup'
import { statistics } from './modules/statistics'

export const app = new Elysia().use(account).use(oauth2).use(signup).use(statistics)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
