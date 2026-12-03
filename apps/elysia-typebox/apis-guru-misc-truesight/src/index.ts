import { Elysia } from 'elysia'
import { hardware } from './modules/hardware'

export const app = new Elysia().use(hardware)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
