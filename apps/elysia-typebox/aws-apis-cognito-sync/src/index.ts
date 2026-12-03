import { Elysia } from 'elysia'
import { identitypools } from './modules/identitypools'

export const app = new Elysia().use(identitypools)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
