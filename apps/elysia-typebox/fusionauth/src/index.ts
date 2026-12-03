import { Elysia } from 'elysia'
import { wellKnown } from './modules/wellKnown'
import { api } from './modules/api'
import { oauth2 } from './modules/oauth2'

export const app = new Elysia().use(wellKnown).use(api).use(oauth2)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
