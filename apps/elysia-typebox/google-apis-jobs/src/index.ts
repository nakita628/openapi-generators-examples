import { Elysia } from 'elysia'
import { v3p1beta1 } from './modules/v3p1beta1'

export const app = new Elysia().use(v3p1beta1)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
