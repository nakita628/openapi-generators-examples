import { Elysia } from 'elysia'
import { geomarks } from './modules/geomarks'

export const app = new Elysia().use(geomarks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
