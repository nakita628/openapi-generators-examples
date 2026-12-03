import { Elysia } from 'elysia'
import { adhocprofilesV1Adhocprofileservice } from './modules/adhocprofilesV1Adhocprofileservice'

export const app = new Elysia().use(adhocprofilesV1Adhocprofileservice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
