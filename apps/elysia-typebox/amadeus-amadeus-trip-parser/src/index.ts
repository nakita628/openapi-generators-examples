import { Elysia } from 'elysia'
import { travel } from './modules/travel'

export const app = new Elysia().use(travel)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
