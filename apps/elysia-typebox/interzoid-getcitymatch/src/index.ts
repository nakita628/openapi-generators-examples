import { Elysia } from 'elysia'
import { getcitymatch } from './modules/getcitymatch'

export const app = new Elysia().use(getcitymatch)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
