import { Elysia } from 'elysia'
import { api } from './modules/api'
import { feeds } from './modules/feeds'
import { staticModule } from './modules/static'

export const app = new Elysia().use(api).use(feeds).use(staticModule)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
