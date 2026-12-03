import { Elysia } from 'elysia'
import { bin } from './modules/bin'

export const app = new Elysia().use(bin)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
