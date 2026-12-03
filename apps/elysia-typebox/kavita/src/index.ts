import { Elysia } from 'elysia'
import { api } from './modules/api'
import { kobo } from './modules/kobo'
import { oidc } from './modules/oidc'

export const app = new Elysia().use(api).use(kobo).use(oidc)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
