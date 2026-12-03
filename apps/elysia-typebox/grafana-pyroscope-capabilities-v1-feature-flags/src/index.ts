import { Elysia } from 'elysia'
import { capabilitiesV1Featureflagsservice } from './modules/capabilitiesV1Featureflagsservice'

export const app = new Elysia().use(capabilitiesV1Featureflagsservice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
