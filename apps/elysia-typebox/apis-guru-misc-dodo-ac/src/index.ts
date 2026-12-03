import { Elysia } from 'elysia'
import { nh } from './modules/nh'
import { villagers } from './modules/villagers'

export const app = new Elysia().use(nh).use(villagers)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
