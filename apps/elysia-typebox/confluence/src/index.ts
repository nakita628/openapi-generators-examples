import { Elysia } from 'elysia'
import { wiki } from './modules/wiki'

export const app = new Elysia().use(wiki)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
