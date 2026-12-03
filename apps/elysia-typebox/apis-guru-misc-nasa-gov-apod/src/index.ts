import { Elysia } from 'elysia'
import { apod } from './modules/apod'

export const app = new Elysia().use(apod)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
