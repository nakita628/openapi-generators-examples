import { Elysia } from 'elysia'
import { transaction } from './modules/transaction'

export const app = new Elysia().use(transaction)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
