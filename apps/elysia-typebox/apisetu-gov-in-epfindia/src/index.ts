import { Elysia } from 'elysia'
import { epfsc } from './modules/epfsc'
import { pecer } from './modules/pecer'
import { uncrd } from './modules/uncrd'

export const app = new Elysia().use(epfsc).use(pecer).use(uncrd)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
