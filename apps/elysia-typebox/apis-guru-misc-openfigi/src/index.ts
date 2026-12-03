import { Elysia } from 'elysia'
import { mapping } from './modules/mapping'

export const app = new Elysia().use(mapping)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
