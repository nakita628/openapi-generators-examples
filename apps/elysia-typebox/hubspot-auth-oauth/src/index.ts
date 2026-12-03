import { Elysia } from 'elysia'
import { oauth } from './modules/oauth'

export const app = new Elysia().use(oauth)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
