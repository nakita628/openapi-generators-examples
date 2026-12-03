import { Elysia } from 'elysia'
import { cncer } from './modules/cncer'
import { mutan } from './modules/mutan'

export const app = new Elysia().use(cncer).use(mutan)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
