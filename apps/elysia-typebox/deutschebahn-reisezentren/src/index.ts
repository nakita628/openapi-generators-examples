import { Elysia } from 'elysia'
import { reisezentren } from './modules/reisezentren'

export const app = new Elysia().use(reisezentren)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
