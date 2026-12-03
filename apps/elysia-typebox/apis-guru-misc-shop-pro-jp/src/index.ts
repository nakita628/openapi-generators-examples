import { Elysia } from 'elysia'
import { appstore } from './modules/appstore'
import { v1 } from './modules/v1'

export const app = new Elysia().use(appstore).use(v1)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
