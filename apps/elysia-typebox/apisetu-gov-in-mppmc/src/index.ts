import { Elysia } from 'elysia'
import { socer } from './modules/socer'

export const app = new Elysia().use(socer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
