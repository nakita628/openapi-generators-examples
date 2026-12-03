import { initTRPC } from '@trpc/server'
import { filesRouter } from './files'

const t = initTRPC.create()

export const appRouter = t.router({ files: filesRouter })
