import { Elysia } from 'elysia'
import { fact } from './modules/fact'

export const app = new Elysia().use(fact)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
