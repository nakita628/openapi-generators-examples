import { Elysia } from 'elysia'
import { getaddressmatch } from './modules/getaddressmatch'

export const app = new Elysia().use(getaddressmatch)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
