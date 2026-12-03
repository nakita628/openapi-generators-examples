import { initTRPC } from '@trpc/server'
import { lpgsvRouter } from './lpgsv'

const t = initTRPC.create()

export const appRouter = t.router({ lpgsv: lpgsvRouter })
