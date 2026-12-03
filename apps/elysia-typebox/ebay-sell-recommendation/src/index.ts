import { Elysia } from 'elysia'
import { find } from './modules/find'

export const app = new Elysia().use(find)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
