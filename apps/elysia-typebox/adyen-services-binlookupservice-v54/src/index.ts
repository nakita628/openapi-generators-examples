import { Elysia } from 'elysia'
import { get3dsavailability } from './modules/get3dsavailability'
import { getcostestimate } from './modules/getcostestimate'

export const app = new Elysia().use(get3dsavailability).use(getcostestimate)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
