import { Elysia } from 'elysia'
import { hvcer } from './modules/hvcer'
import { svcer } from './modules/svcer'

export const app = new Elysia().use(hvcer).use(svcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
