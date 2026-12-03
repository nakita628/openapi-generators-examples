import { Elysia } from 'elysia'
import { getcountrymatch } from './modules/getcountrymatch'

export const app = new Elysia().use(getcountrymatch)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
