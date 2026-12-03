import { Elysia } from 'elysia'
import { playbyplay } from './modules/playbyplay'
import { playbyplaydelta } from './modules/playbyplaydelta'

export const app = new Elysia().use(playbyplay).use(playbyplaydelta)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
