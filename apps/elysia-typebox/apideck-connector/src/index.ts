import { Elysia } from 'elysia'
import { connector } from './modules/connector'

export const app = new Elysia().use(connector)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
