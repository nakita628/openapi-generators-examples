import { Elysia } from 'elysia'
import { api } from './modules/api'
import { buscaautocomplete } from './modules/buscaautocomplete'

export const app = new Elysia().use(api).use(buscaautocomplete)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
