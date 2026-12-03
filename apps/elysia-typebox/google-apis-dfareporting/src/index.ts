import { Elysia } from 'elysia'
import { reports } from './modules/reports'
import { userprofiles } from './modules/userprofiles'

export const app = new Elysia().use(reports).use(userprofiles)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
