import { initTRPC } from '@trpc/server'
import { repositoryRouter } from './repository'

const t = initTRPC.create()

export const appRouter = t.router({ repository: repositoryRouter })
