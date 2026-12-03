import { Elysia } from 'elysia'
import { streams } from './modules/streams'

export const app = new Elysia().use(streams)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
