import { Elysia } from 'elysia'
import { vVersion } from './modules/vVersion'

export const app = new Elysia().use(vVersion)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
