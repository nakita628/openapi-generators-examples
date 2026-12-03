import { Elysia } from 'elysia'
import { skmst } from './modules/skmst'

export const app = new Elysia().use(skmst)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
