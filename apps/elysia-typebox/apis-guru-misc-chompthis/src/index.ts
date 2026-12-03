import { Elysia } from 'elysia'
import { food } from './modules/food'

export const app = new Elysia().use(food)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
