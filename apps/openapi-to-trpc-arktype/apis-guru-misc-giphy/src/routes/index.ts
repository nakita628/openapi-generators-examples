import { initTRPC } from '@trpc/server'
import { gifsRouter } from './gifs'
import { stickersRouter } from './stickers'

const t = initTRPC.create()

export const appRouter = t.router({ gifs: gifsRouter, stickers: stickersRouter })
