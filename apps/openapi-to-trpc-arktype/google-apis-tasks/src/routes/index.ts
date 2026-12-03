import { initTRPC } from '@trpc/server'
import { tasksRouter } from './tasks'

const t = initTRPC.create()

export const appRouter = t.router({ tasks: tasksRouter })
