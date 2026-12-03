import { Elysia } from 'elysia'
import { gw } from './modules/gw'
import { oauth2 } from './modules/oauth2'
import { v1 } from './modules/v1'

export const app = new Elysia().use(gw).use(oauth2).use(v1)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
