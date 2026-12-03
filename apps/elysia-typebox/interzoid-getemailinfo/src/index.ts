import { Elysia } from 'elysia'
import { getemailinfo } from './modules/getemailinfo'

export const app = new Elysia().use(getemailinfo)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
