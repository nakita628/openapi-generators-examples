import { Elysia } from 'elysia'
import { pdf } from './modules/pdf'

export const app = new Elysia().use(pdf)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
