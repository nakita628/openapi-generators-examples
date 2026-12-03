import { Elysia } from 'elysia'
import { feedconnections } from './modules/feedconnections'
import { statements } from './modules/statements'

export const app = new Elysia().use(feedconnections).use(statements)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
