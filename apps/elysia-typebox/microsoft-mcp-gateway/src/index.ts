import { Elysia } from 'elysia'
import { adapters } from './modules/adapters'
import { tools } from './modules/tools'
import { mcp } from './modules/mcp'

export const app = new Elysia().use(adapters).use(tools).use(mcp)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
