import { Elysia } from 'elysia'
import { catalogs } from './modules/catalogs'
import { principals } from './modules/principals'
import { principalRoles } from './modules/principalRoles'

export const app = new Elysia().use(catalogs).use(principals).use(principalRoles)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
