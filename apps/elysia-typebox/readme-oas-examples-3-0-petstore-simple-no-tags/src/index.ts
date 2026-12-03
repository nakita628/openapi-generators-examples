import { Elysia } from 'elysia'
import { pet } from './modules/pet'

export const app = new Elysia().use(pet)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
