import { Elysia } from 'elysia'
import { phcer } from './modules/phcer'
import { rpcer } from './modules/rpcer'

export const app = new Elysia().use(phcer).use(rpcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
