import { Elysia } from 'elysia'
import { customsearch } from './modules/customsearch'

export const app = new Elysia().use(customsearch)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
