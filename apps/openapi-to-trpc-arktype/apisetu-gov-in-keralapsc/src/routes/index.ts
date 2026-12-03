import { initTRPC } from '@trpc/server'
import { otcerRouter } from './otcer'

const t = initTRPC.create()

export const appRouter = t.router({ otcer: otcerRouter })
