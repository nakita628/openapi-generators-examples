import { Elysia } from 'elysia'
import { vault } from './modules/vault'

export const app = new Elysia().use(vault)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
