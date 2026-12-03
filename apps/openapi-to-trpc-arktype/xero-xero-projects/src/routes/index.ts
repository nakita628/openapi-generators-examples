import { initTRPC } from '@trpc/server'
import { ProjectsRouter } from './projects'
import { ProjectsUsersRouter } from './projects-users'

const t = initTRPC.create()

export const appRouter = t.router({ Projects: ProjectsRouter, ProjectsUsers: ProjectsUsersRouter })
