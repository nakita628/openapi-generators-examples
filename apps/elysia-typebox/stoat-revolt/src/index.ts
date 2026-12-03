import { Elysia } from 'elysia'
import { root } from './modules/root'
import { users } from './modules/users'
import { bots } from './modules/bots'
import { channels } from './modules/channels'
import { servers } from './modules/servers'
import { invites } from './modules/invites'
import { custom } from './modules/custom'
import { safety } from './modules/safety'
import { auth } from './modules/auth'
import { onboard } from './modules/onboard'
import { policy } from './modules/policy'
import { push } from './modules/push'
import { sync } from './modules/sync'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(root)
  .use(users)
  .use(bots)
  .use(channels)
  .use(servers)
  .use(invites)
  .use(custom)
  .use(safety)
  .use(auth)
  .use(onboard)
  .use(policy)
  .use(push)
  .use(sync)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
