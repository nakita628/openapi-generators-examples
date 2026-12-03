import { Elysia } from 'elysia'
import { seldon } from './modules/seldon'

export const app = new Elysia().use(seldon)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
