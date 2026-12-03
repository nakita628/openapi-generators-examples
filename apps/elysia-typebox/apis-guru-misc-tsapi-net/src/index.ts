import { Elysia } from 'elysia'
import { surveys } from './modules/surveys'

export const app = new Elysia().use(surveys)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
