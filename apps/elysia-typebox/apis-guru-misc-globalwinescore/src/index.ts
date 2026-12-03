import { Elysia } from 'elysia'
import { globalwinescores } from './modules/globalwinescores'

export const app = new Elysia().use(globalwinescores)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
