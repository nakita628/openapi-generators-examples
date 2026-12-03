import { Elysia } from 'elysia'
import { androidenterprise } from './modules/androidenterprise'

export const app = new Elysia().use(androidenterprise)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
