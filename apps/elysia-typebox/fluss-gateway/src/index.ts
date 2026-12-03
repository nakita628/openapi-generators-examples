import { Elysia } from 'elysia'
import { health } from './modules/health'
import { ready } from './modules/ready'
import { v1 } from './modules/v1'

export const app = new Elysia().use(health).use(ready).use(v1)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
