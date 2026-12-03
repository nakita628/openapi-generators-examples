import { Elysia } from 'elysia'
import { groups } from './modules/groups'

export const app = new Elysia().use(groups)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
