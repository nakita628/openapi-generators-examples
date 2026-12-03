import { Elysia } from 'elysia'
import { appinstalls } from './modules/appinstalls'

export const app = new Elysia().use(appinstalls)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
