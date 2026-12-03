import { Elysia } from 'elysia'
import { addon } from './modules/addon'
import { hookEvents } from './modules/hookEvents'
import { pullrequests } from './modules/pullrequests'
import { repositories } from './modules/repositories'
import { snippets } from './modules/snippets'
import { teams } from './modules/teams'
import { user } from './modules/user'
import { users } from './modules/users'
import { workspaces } from './modules/workspaces'

export const app = new Elysia()
  .use(addon)
  .use(hookEvents)
  .use(pullrequests)
  .use(repositories)
  .use(snippets)
  .use(teams)
  .use(user)
  .use(users)
  .use(workspaces)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
