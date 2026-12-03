import { Elysia } from 'elysia'
import { getcitystandard } from './modules/getcitystandard'

export const app = new Elysia().use(getcitystandard)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
