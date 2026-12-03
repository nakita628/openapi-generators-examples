import { Elysia } from 'elysia'
import { games } from './modules/games'

export const app = new Elysia().use(games)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
