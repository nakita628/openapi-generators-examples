import { Elysia } from 'elysia'
import { apps } from './modules/apps'
import { audiences } from './modules/audiences'
import { autocompletes } from './modules/autocompletes'
import { conversations } from './modules/conversations'
import { groups } from './modules/groups'
import { industries } from './modules/industries'
import { markdown } from './modules/markdown'
import { messages } from './modules/messages'
import { positions } from './modules/positions'
import { users } from './modules/users'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(apps)
  .use(audiences)
  .use(autocompletes)
  .use(conversations)
  .use(groups)
  .use(industries)
  .use(markdown)
  .use(messages)
  .use(positions)
  .use(users)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
