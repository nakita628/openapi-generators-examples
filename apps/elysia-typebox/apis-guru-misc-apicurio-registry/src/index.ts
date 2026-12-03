import { Elysia } from 'elysia'
import { admin } from './modules/admin'
import { groups } from './modules/groups'
import { ids } from './modules/ids'
import { search } from './modules/search'
import { system } from './modules/system'
import { users } from './modules/users'

export const app = new Elysia().use(admin).use(groups).use(ids).use(search).use(system).use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
