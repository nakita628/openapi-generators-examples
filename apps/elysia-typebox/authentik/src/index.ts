import { Elysia } from 'elysia'
import { admin } from './modules/admin'
import { agents } from './modules/agents'
import { authenticators } from './modules/authenticators'
import { core } from './modules/core'
import { crypto } from './modules/crypto'
import { debug } from './modules/debug'
import { endpoints } from './modules/endpoints'
import { enterprise } from './modules/enterprise'
import { events } from './modules/events'
import { flows } from './modules/flows'
import { lifecycle } from './modules/lifecycle'
import { managed } from './modules/managed'
import { oauth2 } from './modules/oauth2'
import { outposts } from './modules/outposts'
import { policies } from './modules/policies'
import { propertymappings } from './modules/propertymappings'
import { providers } from './modules/providers'
import { rac } from './modules/rac'
import { rbac } from './modules/rbac'
import { reports } from './modules/reports'
import { requests } from './modules/requests'
import { root } from './modules/root'
import { schema } from './modules/schema'
import { sources } from './modules/sources'
import { ssf } from './modules/ssf'
import { stages } from './modules/stages'
import { tasks } from './modules/tasks'

export const app = new Elysia()
  .use(admin)
  .use(agents)
  .use(authenticators)
  .use(core)
  .use(crypto)
  .use(debug)
  .use(endpoints)
  .use(enterprise)
  .use(events)
  .use(flows)
  .use(lifecycle)
  .use(managed)
  .use(oauth2)
  .use(outposts)
  .use(policies)
  .use(propertymappings)
  .use(providers)
  .use(rac)
  .use(rbac)
  .use(reports)
  .use(requests)
  .use(root)
  .use(schema)
  .use(sources)
  .use(ssf)
  .use(stages)
  .use(tasks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
