import { initTRPC } from '@trpc/server'
import { assetsRouter } from './assets'
import { renderRouter } from './render'

const t = initTRPC.create()

export const appRouter = t.router({ assets: assetsRouter, render: renderRouter })
