import { Elysia } from 'elysia'
import { auth } from './modules/auth'
import { scrobble } from './modules/scrobble'
import { user } from './modules/user'

export const app = new Elysia().use(auth).use(scrobble).use(user)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
