import { Elysia } from 'elysia'
import { dpicr } from './modules/dpicr'

export const app = new Elysia().use(dpicr)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
