import { initTRPC } from '@trpc/server'
import { designerRouter } from './designer'
import { templatesRouter } from './templates'

const t = initTRPC.create()

export const appRouter = t.router({ designer: designerRouter, templates: templatesRouter })
