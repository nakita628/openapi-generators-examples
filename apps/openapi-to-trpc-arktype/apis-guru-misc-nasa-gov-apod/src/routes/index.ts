import { initTRPC } from '@trpc/server'
import { apodRouter } from './apod'

const t = initTRPC.create()

export const appRouter = t.router({ apod: apodRouter })
