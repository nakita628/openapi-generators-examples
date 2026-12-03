import { Elysia } from 'elysia'
import { v1beta } from './modules/v1beta'
import { v1beta1 } from './modules/v1beta1'
import { v1 } from './modules/v1'
import { v2beta1 } from './modules/v2beta1'
import { v2 } from './modules/v2'

export const app = new Elysia().use(v1beta).use(v1beta1).use(v1).use(v2beta1).use(v2)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
