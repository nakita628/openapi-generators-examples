import { initTRPC } from '@trpc/server'
import { configRouter } from './config'
import { connectionsRouter } from './connections'
import { dagSourcesRouter } from './dag-sources'
import { dagWarningsRouter } from './dag-warnings'
import { dagsRouter } from './dags'
import { datasetsRouter } from './datasets'
import { eventLogsRouter } from './event-logs'
import { healthRouter } from './health'
import { importErrorsRouter } from './import-errors'
import { permissionsRouter } from './permissions'
import { pluginsRouter } from './plugins'
import { poolsRouter } from './pools'
import { providersRouter } from './providers'
import { rolesRouter } from './roles'
import { usersRouter } from './users'
import { variablesRouter } from './variables'
import { versionRouter } from './version'

const t = initTRPC.create()

export const appRouter = t.router({
  config: configRouter,
  connections: connectionsRouter,
  dagSources: dagSourcesRouter,
  dagWarnings: dagWarningsRouter,
  dags: dagsRouter,
  datasets: datasetsRouter,
  eventLogs: eventLogsRouter,
  health: healthRouter,
  importErrors: importErrorsRouter,
  permissions: permissionsRouter,
  plugins: pluginsRouter,
  pools: poolsRouter,
  providers: providersRouter,
  roles: rolesRouter,
  users: usersRouter,
  variables: variablesRouter,
  version: versionRouter,
})
