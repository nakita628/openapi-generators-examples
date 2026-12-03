import { initTRPC } from '@trpc/server'
import { groupsRouter } from './groups'

const t = initTRPC.create()

export const appRouter = t.router({ groups: groupsRouter })
