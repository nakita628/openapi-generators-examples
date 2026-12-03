import { Elysia } from 'elysia'
import { submit } from './modules/submit'

export const app = new Elysia().use(submit)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
