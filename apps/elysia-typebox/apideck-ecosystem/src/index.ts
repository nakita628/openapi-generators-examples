import { Elysia } from 'elysia'
import { ecosystems } from './modules/ecosystems'

export const app = new Elysia().use(ecosystems)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
