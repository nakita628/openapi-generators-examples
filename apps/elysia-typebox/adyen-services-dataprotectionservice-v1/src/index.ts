import { Elysia } from 'elysia'
import { requestsubjecterasure } from './modules/requestsubjecterasure'

export const app = new Elysia().use(requestsubjecterasure)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
