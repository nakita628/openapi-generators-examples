import { Elysia } from 'elysia'
import { v1 } from './modules/v1'
import { v2beta1 } from './modules/v2beta1'
import { v2 } from './modules/v2'
import { v3 } from './modules/v3'

export const app = new Elysia().use(v1).use(v2beta1).use(v2).use(v3)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
