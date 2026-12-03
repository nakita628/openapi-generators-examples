import { Elysia } from 'elysia'
import { gov } from './modules/gov'

export const app = new Elysia().use(gov)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
