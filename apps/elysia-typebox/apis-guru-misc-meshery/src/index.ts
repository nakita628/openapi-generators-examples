import { Elysia } from 'elysia'
import { api } from './modules/api'
import { provider } from './modules/provider'

export const app = new Elysia().use(api).use(provider)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
