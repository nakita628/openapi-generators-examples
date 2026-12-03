import { Elysia } from 'elysia'
import { pirate } from './modules/pirate'

export const app = new Elysia().use(pirate)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
