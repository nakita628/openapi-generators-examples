import { Elysia } from 'elysia'
import { govid } from './modules/govid'
import { phcer } from './modules/phcer'

export const app = new Elysia().use(govid).use(phcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
