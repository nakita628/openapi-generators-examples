import { Elysia } from 'elysia'
import { budgets } from './modules/budgets'
import { user } from './modules/user'

export const app = new Elysia().use(budgets).use(user)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
