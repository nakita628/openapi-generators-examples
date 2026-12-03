import { Elysia } from 'elysia'
import { form } from './modules/form'

export const app = new Elysia().use(form)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
