import { initTRPC } from '@trpc/server'
import { addonRouter } from './addon'
import { hookEventsRouter } from './hook-events'
import { pullrequestsRouter } from './pullrequests'
import { repositoriesRouter } from './repositories'
import { snippetsRouter } from './snippets'
import { teamsRouter } from './teams'
import { userRouter } from './user'
import { usersRouter } from './users'
import { workspacesRouter } from './workspaces'

const t = initTRPC.create()

export const appRouter = t.router({
  addon: addonRouter,
  hookEvents: hookEventsRouter,
  pullrequests: pullrequestsRouter,
  repositories: repositoriesRouter,
  snippets: snippetsRouter,
  teams: teamsRouter,
  user: userRouter,
  users: usersRouter,
  workspaces: workspacesRouter,
})
