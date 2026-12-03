import { Elysia } from 'elysia'
import { getareacode } from './modules/getareacode'

export const app = new Elysia().use(getareacode)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
