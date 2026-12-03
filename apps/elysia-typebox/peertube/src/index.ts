import { Elysia } from 'elysia'
import { staticModule } from './modules/static'
import { download } from './modules/download'
import { feeds } from './modules/feeds'
import { api } from './modules/api'

export const app = new Elysia().use(staticModule).use(download).use(feeds).use(api)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
