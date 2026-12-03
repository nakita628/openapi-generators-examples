import { initTRPC } from '@trpc/server'
import { accountsRouter } from './accounts'
import { appsRouter } from './apps'
import { meRouter } from './me'

const t = initTRPC.create()

export const appRouter = t.router({ accounts: accountsRouter, apps: appsRouter, me: meRouter })
