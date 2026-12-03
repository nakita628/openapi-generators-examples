import { Elysia } from 'elysia'
import { pecer } from './modules/pecer'
import { prfnd } from './modules/prfnd'

export const app = new Elysia().use(pecer).use(prfnd)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
