import { Elysia } from 'elysia'
import { sites } from './modules/sites'

export const app = new Elysia().use(sites)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
