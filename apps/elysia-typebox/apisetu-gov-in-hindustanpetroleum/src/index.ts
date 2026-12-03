import { Elysia } from 'elysia'
import { lpgsv } from './modules/lpgsv'

export const app = new Elysia().use(lpgsv)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
