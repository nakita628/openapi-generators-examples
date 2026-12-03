import { initTRPC } from '@trpc/server'
import { employeesRouter } from './employees'

const t = initTRPC.create()

export const appRouter = t.router({ employees: employeesRouter })
