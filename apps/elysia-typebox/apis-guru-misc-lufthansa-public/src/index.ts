import { Elysia } from 'elysia'
import { offers } from './modules/offers'
import { operations } from './modules/operations'
import { references } from './modules/references'

export const app = new Elysia().use(offers).use(operations).use(references)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
