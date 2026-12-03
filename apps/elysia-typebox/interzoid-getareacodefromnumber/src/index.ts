import { Elysia } from 'elysia'
import { getareacodefromnumber } from './modules/getareacodefromnumber'

export const app = new Elysia().use(getareacodefromnumber)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
