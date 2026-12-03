import { Elysia } from 'elysia'
import { platform } from './modules/platform'

export const app = new Elysia().use(platform)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
