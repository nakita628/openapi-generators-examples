import { Elysia } from 'elysia'
import { root } from './modules/root'
import { lists } from './modules/lists'
import { names } from './modules/names'
import { swatch } from './modules/swatch'

export const app = new Elysia().use(root).use(lists).use(names).use(swatch)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
