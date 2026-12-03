import { initTRPC } from '@trpc/server'
import { getglobalnumberinfoRouter } from './getglobalnumberinfo'

const t = initTRPC.create()

export const appRouter = t.router({ getglobalnumberinfo: getglobalnumberinfoRouter })
