import { Elysia } from 'elysia'
import { shakespeare } from './modules/shakespeare'

export const app = new Elysia().use(shakespeare)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
