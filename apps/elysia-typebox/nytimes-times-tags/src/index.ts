import { Elysia } from 'elysia'
import { timestags } from './modules/timestags'

export const app = new Elysia().use(timestags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
