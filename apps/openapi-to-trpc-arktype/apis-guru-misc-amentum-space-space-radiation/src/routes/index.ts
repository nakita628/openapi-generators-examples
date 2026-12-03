import { initTRPC } from '@trpc/server'
import { gcrRouter } from './gcr'
import { trappedRouter } from './trapped'

const t = initTRPC.create()

export const appRouter = t.router({ gcr: gcrRouter, trapped: trappedRouter })
