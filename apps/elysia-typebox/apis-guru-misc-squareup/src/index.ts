import { Elysia } from 'elysia'
import { mobile } from './modules/mobile'
import { oauth2 } from './modules/oauth2'
import { v1 } from './modules/v1'
import { v2 } from './modules/v2'

export const app = new Elysia().use(mobile).use(oauth2).use(v1).use(v2)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
