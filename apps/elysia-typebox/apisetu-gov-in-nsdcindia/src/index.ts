import { Elysia } from 'elysia'
import { escer } from './modules/escer'
import { skcer } from './modules/skcer'

export const app = new Elysia().use(escer).use(skcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
