import { initTRPC } from '@trpc/server'
import { youtubeRouter } from './youtube'

const t = initTRPC.create()

export const appRouter = t.router({ youtube: youtubeRouter })
