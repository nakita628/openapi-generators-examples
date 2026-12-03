import { Elysia } from 'elysia'
import { translate } from './modules/translate'

export const app = new Elysia().use(translate)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
