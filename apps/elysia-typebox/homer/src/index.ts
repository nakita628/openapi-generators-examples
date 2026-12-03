import { Elysia } from 'elysia'
import { auth } from './modules/auth'
import { users } from './modules/users'
import { me } from './modules/me'
import { transactions } from './modules/transactions'
import { messages } from './modules/messages'
import { exports } from './modules/exports'
import { imports } from './modules/imports'
import { dashboards } from './modules/dashboards'
import { mappings } from './modules/mappings'
import { hepsubs } from './modules/hepsubs'
import { aliases } from './modules/aliases'
import { ipaliases } from './modules/ipaliases'
import { advanced } from './modules/advanced'
import { scripts } from './modules/scripts'
import { openapiJson } from './modules/openapiJson'
import { authTokens } from './modules/authTokens'
import { agents } from './modules/agents'
import { db } from './modules/db'
import { modules } from './modules/modules'
import { statistics } from './modules/statistics'
import { logs } from './modules/logs'
import { integrations } from './modules/integrations'
import { stream } from './modules/stream'

export const app = new Elysia()
  .use(auth)
  .use(users)
  .use(me)
  .use(transactions)
  .use(messages)
  .use(exports)
  .use(imports)
  .use(dashboards)
  .use(mappings)
  .use(hepsubs)
  .use(aliases)
  .use(ipaliases)
  .use(advanced)
  .use(scripts)
  .use(openapiJson)
  .use(authTokens)
  .use(agents)
  .use(db)
  .use(modules)
  .use(statistics)
  .use(logs)
  .use(integrations)
  .use(stream)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
