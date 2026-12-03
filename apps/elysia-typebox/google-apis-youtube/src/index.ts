import { Elysia } from 'elysia'
import { youtube } from './modules/youtube'

export const app = new Elysia().use(youtube)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
