import { Elysia } from 'elysia'
import { getglobaltime } from './modules/getglobaltime'

export const app = new Elysia().use(getglobaltime)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
