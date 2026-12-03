import { initTRPC } from '@trpc/server'
import { visitorIdentificationRouter } from './visitor-identification'

const t = initTRPC.create()

export const appRouter = t.router({ visitorIdentification: visitorIdentificationRouter })
