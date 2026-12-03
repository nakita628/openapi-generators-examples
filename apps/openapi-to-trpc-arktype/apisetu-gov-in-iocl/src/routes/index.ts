import { initTRPC } from '@trpc/server'
import { lpgsvRouter } from './lpgsv'
import { lpgtvRouter } from './lpgtv'

const t = initTRPC.create()

export const appRouter = t.router({ lpgsv: lpgsvRouter, lpgtv: lpgtvRouter })
