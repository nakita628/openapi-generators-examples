import { Elysia } from 'elysia'
import { advanced } from './modules/advanced'
import { basic } from './modules/basic'
import { standard } from './modules/standard'

export const app = new Elysia().use(advanced).use(basic).use(standard)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
