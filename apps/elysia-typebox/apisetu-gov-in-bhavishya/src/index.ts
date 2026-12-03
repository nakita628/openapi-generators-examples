import { Elysia } from 'elysia'
import { pecer } from './modules/pecer'

export const app = new Elysia().use(pecer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
