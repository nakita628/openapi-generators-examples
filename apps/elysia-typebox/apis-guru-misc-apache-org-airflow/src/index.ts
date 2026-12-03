import { Elysia } from 'elysia'
import { config } from './modules/config'
import { connections } from './modules/connections'
import { dagsources } from './modules/dagsources'
import { dagwarnings } from './modules/dagwarnings'
import { dags } from './modules/dags'
import { datasets } from './modules/datasets'
import { eventlogs } from './modules/eventlogs'
import { health } from './modules/health'
import { importerrors } from './modules/importerrors'
import { permissions } from './modules/permissions'
import { plugins } from './modules/plugins'
import { pools } from './modules/pools'
import { providers } from './modules/providers'
import { roles } from './modules/roles'
import { users } from './modules/users'
import { variables } from './modules/variables'
import { version } from './modules/version'

export const app = new Elysia()
  .use(config)
  .use(connections)
  .use(dagsources)
  .use(dagwarnings)
  .use(dags)
  .use(datasets)
  .use(eventlogs)
  .use(health)
  .use(importerrors)
  .use(permissions)
  .use(plugins)
  .use(pools)
  .use(providers)
  .use(roles)
  .use(users)
  .use(variables)
  .use(version)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
