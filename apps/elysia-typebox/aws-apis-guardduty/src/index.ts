import { Elysia } from 'elysia'
import { detector } from './modules/detector'
import { invitation } from './modules/invitation'
import { admin } from './modules/admin'
import { tags } from './modules/tags'

export const app = new Elysia().use(detector).use(invitation).use(admin).use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
