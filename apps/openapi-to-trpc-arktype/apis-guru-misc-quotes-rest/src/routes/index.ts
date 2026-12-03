import { initTRPC } from '@trpc/server'
import { qodRouter } from './qod'
import { qshowRouter } from './qshow'
import { quoteRouter } from './quote'

const t = initTRPC.create()

export const appRouter = t.router({ qod: qodRouter, qshow: qshowRouter, quote: quoteRouter })
