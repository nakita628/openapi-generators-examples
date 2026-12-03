import { initTRPC } from '@trpc/server'
import { similarityRouter } from './similarity'
import { songRouter } from './song'

const t = initTRPC.create()

export const appRouter = t.router({ similarity: similarityRouter, song: songRouter })
