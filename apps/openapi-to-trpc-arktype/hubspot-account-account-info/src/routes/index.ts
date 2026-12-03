import { initTRPC } from '@trpc/server'
import { accountInfoRouter } from './account-info'

const t = initTRPC.create()

export const appRouter = t.router({ accountInfo: accountInfoRouter })
