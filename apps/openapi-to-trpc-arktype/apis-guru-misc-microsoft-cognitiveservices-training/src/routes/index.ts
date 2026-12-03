import { initTRPC } from '@trpc/server'
import { domainsRouter } from './domains'
import { projectsRouter } from './projects'

const t = initTRPC.create()

export const appRouter = t.router({ domains: domainsRouter, projects: projectsRouter })
