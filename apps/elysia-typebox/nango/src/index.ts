import { Elysia } from 'elysia'
import { catalog } from './modules/catalog'
import { providers } from './modules/providers'
import { integrations } from './modules/integrations'
import { connection } from './modules/connection'
import { connections } from './modules/connections'
import { scripts } from './modules/scripts'
import { functions } from './modules/functions'
import { records } from './modules/records'
import { sync } from './modules/sync'
import { action } from './modules/action'
import { environments } from './modules/environments'
import { environmentVariables } from './modules/environmentVariables'
import { environment } from './modules/environment'
import { proxy } from './modules/proxy'
import { connect } from './modules/connect'

export const app = new Elysia()
  .use(catalog)
  .use(providers)
  .use(integrations)
  .use(connection)
  .use(connections)
  .use(scripts)
  .use(functions)
  .use(records)
  .use(sync)
  .use(action)
  .use(environments)
  .use(environmentVariables)
  .use(environment)
  .use(proxy)
  .use(connect)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
