import { Elysia } from 'elysia'
import { skcer } from './modules/skcer'
import { skmst } from './modules/skmst'

export const app = new Elysia().use(skcer).use(skmst)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
