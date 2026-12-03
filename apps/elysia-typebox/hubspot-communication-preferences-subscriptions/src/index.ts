import { Elysia } from 'elysia'
import { communicationPreferences } from './modules/communicationPreferences'

export const app = new Elysia().use(communicationPreferences)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
