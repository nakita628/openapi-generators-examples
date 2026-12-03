import { Elysia } from 'elysia'
import { app as appModule } from './modules/app'

export const app = new Elysia().use(appModule)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
