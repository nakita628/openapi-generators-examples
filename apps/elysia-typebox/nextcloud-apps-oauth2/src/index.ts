import { Elysia } from 'elysia'
import { indexPhp } from './modules/indexPhp'

export const app = new Elysia().use(indexPhp)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
