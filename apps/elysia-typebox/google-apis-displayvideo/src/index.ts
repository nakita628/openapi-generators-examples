import { Elysia } from 'elysia'
import { download } from './modules/download'
import { media } from './modules/media'
import { v2 } from './modules/v2'

export const app = new Elysia().use(download).use(media).use(v2)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
