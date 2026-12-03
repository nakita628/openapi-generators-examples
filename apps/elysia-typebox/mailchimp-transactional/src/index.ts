import { Elysia } from 'elysia'
import { allowlists } from './modules/allowlists'
import { exports } from './modules/exports'
import { ips } from './modules/ips'
import { inbound } from './modules/inbound'
import { mctemplates } from './modules/mctemplates'
import { messages } from './modules/messages'
import { metadata } from './modules/metadata'
import { rejects } from './modules/rejects'
import { senders } from './modules/senders'
import { subaccounts } from './modules/subaccounts'
import { tags } from './modules/tags'
import { templates } from './modules/templates'
import { urls } from './modules/urls'
import { users } from './modules/users'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(allowlists)
  .use(exports)
  .use(ips)
  .use(inbound)
  .use(mctemplates)
  .use(messages)
  .use(metadata)
  .use(rejects)
  .use(senders)
  .use(subaccounts)
  .use(tags)
  .use(templates)
  .use(urls)
  .use(users)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
