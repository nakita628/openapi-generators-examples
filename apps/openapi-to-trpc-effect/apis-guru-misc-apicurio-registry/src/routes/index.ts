import { initTRPC } from '@trpc/server'
import { adminRouter } from './admin'
import { groupsRouter } from './groups'
import { idsRouter } from './ids'
import { searchRouter } from './search'
import { systemRouter } from './system'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  admin: adminRouter,
  groups: groupsRouter,
  ids: idsRouter,
  search: searchRouter,
  system: systemRouter,
  users: usersRouter,
})
