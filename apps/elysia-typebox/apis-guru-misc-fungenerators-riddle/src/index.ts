import { Elysia } from 'elysia'
import { riddle } from './modules/riddle'

export const app = new Elysia().use(riddle)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
