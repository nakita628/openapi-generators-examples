import { Elysia } from 'elysia'
import { forms } from './modules/forms'

export const app = new Elysia().use(forms)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
