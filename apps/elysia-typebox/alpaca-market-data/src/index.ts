import { Elysia } from 'elysia'
import { v1beta1 } from './modules/v1beta1'
import { v1beta3 } from './modules/v1beta3'
import { v1 } from './modules/v1'
import { v2 } from './modules/v2'
import { v3 } from './modules/v3'

export const app = new Elysia().use(v1beta1).use(v1beta3).use(v1).use(v2).use(v3)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
