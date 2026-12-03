import { Elysia } from 'elysia'
import { dipcr } from './modules/dipcr'

export const app = new Elysia().use(dipcr)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
