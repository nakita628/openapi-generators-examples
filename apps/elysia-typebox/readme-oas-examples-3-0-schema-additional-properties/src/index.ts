import { Elysia } from 'elysia'
import { post } from './modules/post'

export const app = new Elysia().use(post)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
