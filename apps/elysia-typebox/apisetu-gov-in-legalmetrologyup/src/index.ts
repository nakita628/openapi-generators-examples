import { Elysia } from 'elysia'
import { delcs } from './modules/delcs'
import { malcs } from './modules/malcs'
import { palcs } from './modules/palcs'
import { relcs } from './modules/relcs'

export const app = new Elysia().use(delcs).use(malcs).use(palcs).use(relcs)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
