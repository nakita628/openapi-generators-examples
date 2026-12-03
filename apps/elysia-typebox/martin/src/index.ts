import { Elysia } from 'elysia'
import { root } from './modules/root'
import { cache } from './modules/cache'
import { catalog } from './modules/catalog'
import { health } from './modules/health'
import { ogc } from './modules/ogc'
import { style } from './modules/style'

export const app = new Elysia().use(root).use(cache).use(catalog).use(health).use(ogc).use(style)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
