import { initTRPC } from '@trpc/server'
import { oauth2Router } from './oauth2'
import { userinfoRouter } from './userinfo'

const t = initTRPC.create()

export const appRouter = t.router({ oauth2: oauth2Router, userinfo: userinfoRouter })
