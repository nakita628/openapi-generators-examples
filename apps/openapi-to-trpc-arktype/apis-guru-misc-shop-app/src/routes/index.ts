import { initTRPC } from '@trpc/server'
import { openaiRouter } from './openai'

const t = initTRPC.create()

export const appRouter = t.router({ openai: openaiRouter })
