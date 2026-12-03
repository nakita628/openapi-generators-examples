import { Elysia } from 'elysia'
import { customerSupport } from './modules/customerSupport'

export const app = new Elysia().use(customerSupport)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
