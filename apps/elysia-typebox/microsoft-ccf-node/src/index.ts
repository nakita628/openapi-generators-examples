import { Elysia } from 'elysia'
import { node } from './modules/node'

export const app = new Elysia().use(node)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
