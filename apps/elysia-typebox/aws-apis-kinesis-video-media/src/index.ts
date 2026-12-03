import { Elysia } from 'elysia'
import { getmedia } from './modules/getmedia'

export const app = new Elysia().use(getmedia)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
