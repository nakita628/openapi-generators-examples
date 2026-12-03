import { Elysia } from 'elysia'
import { getcountrystandard } from './modules/getcountrystandard'

export const app = new Elysia().use(getcountrystandard)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
