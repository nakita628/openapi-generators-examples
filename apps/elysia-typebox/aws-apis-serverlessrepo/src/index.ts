import { Elysia } from 'elysia'
import { applications } from './modules/applications'

export const app = new Elysia().use(applications)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
