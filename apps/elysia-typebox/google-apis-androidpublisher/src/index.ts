import { Elysia } from 'elysia'
import { androidpublisher } from './modules/androidpublisher'

export const app = new Elysia().use(androidpublisher)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
