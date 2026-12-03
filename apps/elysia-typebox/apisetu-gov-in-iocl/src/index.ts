import { Elysia } from 'elysia'
import { lpgsv } from './modules/lpgsv'
import { lpgtv } from './modules/lpgtv'

export const app = new Elysia().use(lpgsv).use(lpgtv)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
