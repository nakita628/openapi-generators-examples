import { Elysia } from 'elysia'
import { checkcode } from './modules/checkcode'
import { sendcode } from './modules/sendcode'

export const app = new Elysia().use(checkcode).use(sendcode)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
