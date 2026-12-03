import { Elysia } from 'elysia'
import { account } from './modules/account'
import { improve } from './modules/improve'
import { removebg } from './modules/removebg'

export const app = new Elysia().use(account).use(improve).use(removebg)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
