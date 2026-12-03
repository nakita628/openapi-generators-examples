import { Elysia } from 'elysia'
import { aliases } from './modules/aliases'
import { clicks } from './modules/clicks'

export const app = new Elysia().use(aliases).use(clicks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
