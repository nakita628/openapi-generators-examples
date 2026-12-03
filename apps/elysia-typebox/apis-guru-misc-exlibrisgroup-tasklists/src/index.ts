import { Elysia } from 'elysia'
import { almaws } from './modules/almaws'

export const app = new Elysia().use(almaws)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
