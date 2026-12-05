import { Elysia } from 'elysia'
import { ids } from './modules/ids'
import { admin } from './modules/admin'
import { system } from './modules/system'
import { search } from './modules/search'
import { groups } from './modules/groups'
import { users } from './modules/users'

export const app = new Elysia().use(ids).use(admin).use(system).use(search).use(groups).use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
