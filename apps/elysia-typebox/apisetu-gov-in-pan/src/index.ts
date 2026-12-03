import { Elysia } from 'elysia'
import { pancr } from './modules/pancr'

export const app = new Elysia().use(pancr)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
