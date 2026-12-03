import { Elysia } from 'elysia'
import { gcr } from './modules/gcr'
import { trapped } from './modules/trapped'

export const app = new Elysia().use(gcr).use(trapped)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
