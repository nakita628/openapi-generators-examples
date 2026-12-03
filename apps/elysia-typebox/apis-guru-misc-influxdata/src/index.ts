import { Elysia } from 'elysia'
import { root } from './modules/root'
import { authorizations } from './modules/authorizations'
import { buckets } from './modules/buckets'
import { checks } from './modules/checks'
import { dashboards } from './modules/dashboards'
import { dbrps } from './modules/dbrps'
import { deleteModule } from './modules/delete'
import { documents } from './modules/documents'
import { flags } from './modules/flags'
import { health } from './modules/health'
import { labels } from './modules/labels'
import { me } from './modules/me'
import { notificationendpoints } from './modules/notificationendpoints'
import { notificationrules } from './modules/notificationrules'
import { orgs } from './modules/orgs'
import { query } from './modules/query'
import { ready } from './modules/ready'
import { scrapers } from './modules/scrapers'
import { setup } from './modules/setup'
import { signin } from './modules/signin'
import { signout } from './modules/signout'
import { sources } from './modules/sources'
import { stacks } from './modules/stacks'
import { tasks } from './modules/tasks'
import { telegraf } from './modules/telegraf'
import { telegrafs } from './modules/telegrafs'
import { templates } from './modules/templates'
import { users } from './modules/users'
import { variables } from './modules/variables'
import { write } from './modules/write'

export const app = new Elysia()
  .use(root)
  .use(authorizations)
  .use(buckets)
  .use(checks)
  .use(dashboards)
  .use(dbrps)
  .use(deleteModule)
  .use(documents)
  .use(flags)
  .use(health)
  .use(labels)
  .use(me)
  .use(notificationendpoints)
  .use(notificationrules)
  .use(orgs)
  .use(query)
  .use(ready)
  .use(scrapers)
  .use(setup)
  .use(signin)
  .use(signout)
  .use(sources)
  .use(stacks)
  .use(tasks)
  .use(telegraf)
  .use(telegrafs)
  .use(templates)
  .use(users)
  .use(variables)
  .use(write)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
