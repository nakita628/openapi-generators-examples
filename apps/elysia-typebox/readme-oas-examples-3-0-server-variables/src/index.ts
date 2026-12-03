import { Elysia } from 'elysia'
import { global } from './modules/global'
import { operation } from './modules/operation'
import { path } from './modules/path'
import { combo } from './modules/combo'

export const app = new Elysia().use(global).use(operation).use(path).use(combo)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
