import { Elysia } from 'elysia'
import { convertcurrency } from './modules/convertcurrency'

export const app = new Elysia().use(convertcurrency)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
