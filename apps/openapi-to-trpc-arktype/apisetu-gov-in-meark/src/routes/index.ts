import { initTRPC } from '@trpc/server'
import { adcrdRouter } from './adcrd'

const t = initTRPC.create()

export const appRouter = t.router({ adcrd: adcrdRouter })
