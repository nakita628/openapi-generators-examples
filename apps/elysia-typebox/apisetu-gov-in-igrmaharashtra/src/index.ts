import { Elysia } from 'elysia'
import { llcer } from './modules/llcer'

export const app = new Elysia().use(llcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
