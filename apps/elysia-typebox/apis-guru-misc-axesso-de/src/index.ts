import { Elysia } from 'elysia'
import { amz } from './modules/amz'

export const app = new Elysia().use(amz)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
