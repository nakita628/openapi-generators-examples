import { Elysia } from 'elysia'
import { getcompanymatch } from './modules/getcompanymatch'

export const app = new Elysia().use(getcompanymatch)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
