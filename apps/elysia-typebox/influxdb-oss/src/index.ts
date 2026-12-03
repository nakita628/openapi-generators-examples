import { Elysia } from 'elysia'
import { signin } from './modules/signin'
import { signout } from './modules/signout'
import { ping } from './modules/ping'
import { root } from './modules/root'
import { dbrps } from './modules/dbrps'
import { telegraf } from './modules/telegraf'
import { telegrafs } from './modules/telegrafs'
import { variables } from './modules/variables'
import { write } from './modules/write'
import { deleteModule } from './modules/delete'
import { labels } from './modules/labels'
import { dashboards } from './modules/dashboards'
import { query } from './modules/query'
import { buckets } from './modules/buckets'
import { orgs } from './modules/orgs'
import { resources } from './modules/resources'
import { stacks } from './modules/stacks'
import { templates } from './modules/templates'
import { tasks } from './modules/tasks'
import { flags } from './modules/flags'
import { me } from './modules/me'
import { users } from './modules/users'
import { checks } from './modules/checks'
import { notificationrules } from './modules/notificationrules'
import { notificationendpoints } from './modules/notificationendpoints'
import { authorizations } from './modules/authorizations'
import { debug } from './modules/debug'
import { health } from './modules/health'
import { metrics } from './modules/metrics'
import { ready } from './modules/ready'
import { setup } from './modules/setup'
import { sources } from './modules/sources'
import { scrapers } from './modules/scrapers'
import { backup } from './modules/backup'
import { restore } from './modules/restore'
import { config } from './modules/config'
import { remotes } from './modules/remotes'
import { replications } from './modules/replications'

export const app = new Elysia()
  .use(signin)
  .use(signout)
  .use(ping)
  .use(root)
  .use(dbrps)
  .use(telegraf)
  .use(telegrafs)
  .use(variables)
  .use(write)
  .use(deleteModule)
  .use(labels)
  .use(dashboards)
  .use(query)
  .use(buckets)
  .use(orgs)
  .use(resources)
  .use(stacks)
  .use(templates)
  .use(tasks)
  .use(flags)
  .use(me)
  .use(users)
  .use(checks)
  .use(notificationrules)
  .use(notificationendpoints)
  .use(authorizations)
  .use(debug)
  .use(health)
  .use(metrics)
  .use(ready)
  .use(setup)
  .use(sources)
  .use(scrapers)
  .use(backup)
  .use(restore)
  .use(config)
  .use(remotes)
  .use(replications)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
