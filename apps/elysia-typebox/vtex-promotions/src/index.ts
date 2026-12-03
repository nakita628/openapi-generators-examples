import { Elysia } from 'elysia'
import { api } from './modules/api'
import { priceSheet } from './modules/priceSheet'
import { pub } from './modules/pub'

export const app = new Elysia().use(api).use(priceSheet).use(pub)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
