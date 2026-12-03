import { Elysia } from 'elysia'
import { about } from './modules/about'
import { ec } from './modules/ec'

export const app = new Elysia().use(about).use(ec)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
