import { Elysia } from 'elysia'
import { perfectpdf } from './modules/perfectpdf'

export const app = new Elysia().use(perfectpdf)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
