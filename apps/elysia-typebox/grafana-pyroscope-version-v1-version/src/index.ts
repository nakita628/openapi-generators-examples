import { Elysia } from 'elysia'
import { versionV1Version } from './modules/versionV1Version'

export const app = new Elysia().use(versionV1Version)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
