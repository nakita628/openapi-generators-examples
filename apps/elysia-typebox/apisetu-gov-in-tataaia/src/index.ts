import { Elysia } from 'elysia'
import { licer } from './modules/licer'
import { prcpt } from './modules/prcpt'

export const app = new Elysia().use(licer).use(prcpt)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
