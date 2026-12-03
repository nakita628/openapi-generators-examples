import { Elysia } from 'elysia'
import { playbyplay } from './modules/playbyplay'
import { playbyplaydelta } from './modules/playbyplaydelta'
import { simulatedplaybyplay } from './modules/simulatedplaybyplay'

export const app = new Elysia().use(playbyplay).use(playbyplaydelta).use(simulatedplaybyplay)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
