import { Elysia } from 'elysia'
import { api } from './modules/api'
import { ready } from './modules/ready'
import { health } from './modules/health'
import { invite } from './modules/invite'
import { auth } from './modules/auth'
import { edge } from './modules/edge'

export const app = new Elysia().use(api).use(ready).use(health).use(invite).use(auth).use(edge)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
