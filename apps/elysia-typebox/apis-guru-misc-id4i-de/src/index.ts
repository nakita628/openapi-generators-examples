import { Elysia } from 'elysia'
import { account } from './modules/account'
import { api } from './modules/api'
import { go } from './modules/go'
import { login } from './modules/login'
import { whois } from './modules/whois'

export const app = new Elysia().use(account).use(api).use(go).use(login).use(whois)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
