import { Elysia } from 'elysia'
import { account } from './modules/account'
import { auth } from './modules/auth'
import { billing } from './modules/billing'
import { check } from './modules/check'
import { enterprise } from './modules/enterprise'
import { events } from './modules/events'
import { frameworks } from './modules/frameworks'
import { integrations } from './modules/integrations'
import { keys } from './modules/keys'
import { labels } from './modules/labels'
import { plans } from './modules/plans'
import { profile } from './modules/profile'
import { reset } from './modules/reset'
import { setpassword } from './modules/setpassword'
import { targetActions } from './modules/targetActions'
import { targets } from './modules/targets'
import { users } from './modules/users'
import { vulnerabilityDefinitions } from './modules/vulnerabilityDefinitions'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(account)
  .use(auth)
  .use(billing)
  .use(check)
  .use(enterprise)
  .use(events)
  .use(frameworks)
  .use(integrations)
  .use(keys)
  .use(labels)
  .use(plans)
  .use(profile)
  .use(reset)
  .use(setpassword)
  .use(targetActions)
  .use(targets)
  .use(users)
  .use(vulnerabilityDefinitions)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
