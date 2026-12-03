import { Elysia } from 'elysia'
import { root } from './modules/root'
import { account } from './modules/account'
import { accounts } from './modules/accounts'
import { archives } from './modules/archives'
import { eventTypes } from './modules/eventTypes'
import { events } from './modules/events'
import { health } from './modules/health'
import { images } from './modules/images'
import { importModule } from './modules/import'
import { imports } from './modules/imports'
import { oauth } from './modules/oauth'
import { policies } from './modules/policies'
import { query } from './modules/query'
import { registries } from './modules/registries'
import { repositories } from './modules/repositories'
import { status } from './modules/status'
import { subscriptions } from './modules/subscriptions'
import { summaries } from './modules/summaries'
import { system } from './modules/system'
import { user } from './modules/user'
import { version } from './modules/version'

export const app = new Elysia()
  .use(root)
  .use(account)
  .use(accounts)
  .use(archives)
  .use(eventTypes)
  .use(events)
  .use(health)
  .use(images)
  .use(importModule)
  .use(imports)
  .use(oauth)
  .use(policies)
  .use(query)
  .use(registries)
  .use(repositories)
  .use(status)
  .use(subscriptions)
  .use(summaries)
  .use(system)
  .use(user)
  .use(version)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
