import { Elysia } from 'elysia'
import { getstateabbreviation } from './modules/getstateabbreviation'

export const app = new Elysia().use(getstateabbreviation)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
