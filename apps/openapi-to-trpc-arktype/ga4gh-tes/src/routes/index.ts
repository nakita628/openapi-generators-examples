import { initTRPC } from '@trpc/server'
import { serviceInfoRouter } from './service-info'
import { tasksRouter } from './tasks'

const t = initTRPC.create()

export const appRouter = t.router({ serviceInfo: serviceInfoRouter, tasks: tasksRouter })
