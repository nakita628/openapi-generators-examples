import { initTRPC } from '@trpc/server'
import { projectsRouter } from './projects'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({ projects: projectsRouter, tags: tagsRouter })
