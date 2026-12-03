import { Elysia } from 'elysia'
import { bng2latlong } from './modules/bng2latlong'

export const app = new Elysia().use(bng2latlong)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
