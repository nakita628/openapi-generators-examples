import { Elysia } from 'elysia'
import { iticr } from './modules/iticr'

export const app = new Elysia().use(iticr)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
