import { initTRPC } from '@trpc/server'
import { contentJsonRouter } from './content-json'
import { contentRouter } from './content'

const t = initTRPC.create()

export const appRouter = t.router({ contentJson: contentJsonRouter, content: contentRouter })
