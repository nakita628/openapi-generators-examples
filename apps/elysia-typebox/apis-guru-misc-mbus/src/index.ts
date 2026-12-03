import { Elysia } from 'elysia'
import { mbus } from './modules/mbus'

export const app = new Elysia().use(mbus)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
