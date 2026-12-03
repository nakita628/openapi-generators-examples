import { Elysia } from 'elysia'
import { ingesterV1Ingesterservice } from './modules/ingesterV1Ingesterservice'

export const app = new Elysia().use(ingesterV1Ingesterservice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
