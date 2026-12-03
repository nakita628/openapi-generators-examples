import { initTRPC } from '@trpc/server'
import { hardwareRouter } from './hardware'

const t = initTRPC.create()

export const appRouter = t.router({ hardware: hardwareRouter })
