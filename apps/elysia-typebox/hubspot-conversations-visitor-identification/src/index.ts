import { Elysia } from 'elysia'
import { visitorIdentification } from './modules/visitorIdentification'

export const app = new Elysia().use(visitorIdentification)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
