import { Elysia } from 'elysia'
import { settingsV1Recordingrulesservice } from './modules/settingsV1Recordingrulesservice'

export const app = new Elysia().use(settingsV1Recordingrulesservice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
