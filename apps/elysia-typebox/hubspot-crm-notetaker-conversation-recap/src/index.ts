import { Elysia } from 'elysia'
import { notetaker } from './modules/notetaker'

export const app = new Elysia().use(notetaker)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
