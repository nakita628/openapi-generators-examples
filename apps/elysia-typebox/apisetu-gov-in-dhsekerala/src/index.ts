import { Elysia } from 'elysia'
import { hpcer } from './modules/hpcer'

export const app = new Elysia().use(hpcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
