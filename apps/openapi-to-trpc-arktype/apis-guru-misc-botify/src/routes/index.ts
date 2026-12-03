import { initTRPC } from '@trpc/server'
import { analysesRouter } from './analyses'
import { projectsRouter } from './projects'

const t = initTRPC.create()

export const appRouter = t.router({ analyses: analysesRouter, projects: projectsRouter })
