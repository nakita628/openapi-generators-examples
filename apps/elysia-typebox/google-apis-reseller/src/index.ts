import { Elysia } from 'elysia'
import { apps } from './modules/apps'

export const app = new Elysia().use(apps)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
