import { Elysia } from 'elysia'
import { numbers } from './modules/numbers'

export const app = new Elysia().use(numbers)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
