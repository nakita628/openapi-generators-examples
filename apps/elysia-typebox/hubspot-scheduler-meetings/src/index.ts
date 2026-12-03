import { Elysia } from 'elysia'
import { scheduler } from './modules/scheduler'

export const app = new Elysia().use(scheduler)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
