import { Elysia } from 'elysia'
import { fmcer } from './modules/fmcer'

export const app = new Elysia().use(fmcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
