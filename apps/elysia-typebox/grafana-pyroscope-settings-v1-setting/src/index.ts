import { Elysia } from 'elysia'
import { settingsV1Settingsservice } from './modules/settingsV1Settingsservice'

export const app = new Elysia().use(settingsV1Settingsservice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
