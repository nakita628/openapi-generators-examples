import { Elysia } from 'elysia'
import { playcustomapp } from './modules/playcustomapp'

export const app = new Elysia().use(playcustomapp)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
