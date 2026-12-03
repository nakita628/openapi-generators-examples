import { Elysia } from 'elysia'
import { auth } from './modules/auth'
import { belege } from './modules/belege'
import { exportModule } from './modules/export'
import { registrierkassen } from './modules/registrierkassen'

export const app = new Elysia().use(auth).use(belege).use(exportModule).use(registrierkassen)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
