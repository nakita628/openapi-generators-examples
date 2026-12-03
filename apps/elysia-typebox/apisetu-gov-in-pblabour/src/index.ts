import { Elysia } from 'elysia'
import { alsfc } from './modules/alsfc'
import { clcer } from './modules/clcer'
import { srcer } from './modules/srcer'

export const app = new Elysia().use(alsfc).use(clcer).use(srcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
