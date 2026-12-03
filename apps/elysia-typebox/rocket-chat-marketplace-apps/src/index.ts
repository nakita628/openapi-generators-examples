import { Elysia } from 'elysia'
import { api } from './modules/api'
import { app as appModule } from './modules/app'
import { apps } from './modules/apps'

export const app = new Elysia().use(api).use(appModule).use(apps)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
