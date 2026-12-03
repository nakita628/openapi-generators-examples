import { Elysia } from 'elysia'
import { pets } from './modules/pets'

export const app = new Elysia().use(pets)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
