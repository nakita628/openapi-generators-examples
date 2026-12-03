import { Elysia } from 'elysia'
import { hello } from './modules/hello'
import { ready } from './modules/ready'
import { tyk } from './modules/tyk'

export const app = new Elysia().use(hello).use(ready).use(tyk)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
