import { Elysia } from 'elysia'
import { ilpmt } from './modules/ilpmt'

export const app = new Elysia().use(ilpmt)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
