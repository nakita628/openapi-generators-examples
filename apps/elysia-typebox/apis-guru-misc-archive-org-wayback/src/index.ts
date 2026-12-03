import { Elysia } from 'elysia'
import { wayback } from './modules/wayback'

export const app = new Elysia().use(wayback)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
