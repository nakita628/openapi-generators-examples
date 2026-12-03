import { Elysia } from 'elysia'
import { sscer } from './modules/sscer'
import { svcer } from './modules/svcer'

export const app = new Elysia().use(sscer).use(svcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
