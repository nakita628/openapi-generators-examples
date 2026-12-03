import { Elysia } from 'elysia'
import { applications } from './modules/applications'
import { metrics } from './modules/metrics'
import { queries } from './modules/queries'
import { roles } from './modules/roles'
import { tables } from './modules/tables'
import { users } from './modules/users'
import { views } from './modules/views'
import { workspaces } from './modules/workspaces'

export const app = new Elysia()
  .use(applications)
  .use(metrics)
  .use(queries)
  .use(roles)
  .use(tables)
  .use(users)
  .use(views)
  .use(workspaces)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
