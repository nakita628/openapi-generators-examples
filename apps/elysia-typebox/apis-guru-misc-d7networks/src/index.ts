import { Elysia } from 'elysia'
import { balance } from './modules/balance'
import { send } from './modules/send'
import { sendbatch } from './modules/sendbatch'

export const app = new Elysia().use(balance).use(send).use(sendbatch)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
