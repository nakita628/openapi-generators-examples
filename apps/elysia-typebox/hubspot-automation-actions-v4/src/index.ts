import { Elysia } from 'elysia'
import { automation } from './modules/automation'

export const app = new Elysia().use(automation)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
