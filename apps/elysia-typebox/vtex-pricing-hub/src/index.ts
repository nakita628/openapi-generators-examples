import { Elysia } from 'elysia'
import { api } from './modules/api'
import { config } from './modules/config'

export const app = new Elysia().use(api).use(config)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
