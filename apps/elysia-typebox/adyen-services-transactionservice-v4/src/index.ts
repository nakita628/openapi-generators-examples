import { Elysia } from 'elysia'
import { disputes } from './modules/disputes'

export const app = new Elysia().use(disputes)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
