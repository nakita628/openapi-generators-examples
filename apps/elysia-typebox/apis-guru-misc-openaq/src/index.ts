import { Elysia } from 'elysia'
import { faviconIco } from './modules/faviconIco'
import { ping } from './modules/ping'
import { v1 } from './modules/v1'
import { v2 } from './modules/v2'

export const app = new Elysia().use(faviconIco).use(ping).use(v1).use(v2)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
