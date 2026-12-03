import { Elysia } from 'elysia'
import { utility } from './modules/utility'

export const app = new Elysia().use(utility)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
