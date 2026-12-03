import { Elysia } from 'elysia'
import { etcer } from './modules/etcer'
import { govid } from './modules/govid'
import { sicer } from './modules/sicer'

export const app = new Elysia().use(etcer).use(govid).use(sicer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
