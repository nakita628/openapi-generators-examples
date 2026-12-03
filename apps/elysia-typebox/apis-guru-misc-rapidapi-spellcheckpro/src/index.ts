import { Elysia } from 'elysia'
import { checkSpelling } from './modules/checkSpelling'

export const app = new Elysia().use(checkSpelling)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
