import { Elysia } from 'elysia'
import { hackathons } from './modules/hackathons'
import { swaggerDocJson } from './modules/swaggerDocJson'

export const app = new Elysia().use(hackathons).use(swaggerDocJson)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
