import { Elysia } from 'elysia'
import { emails } from './modules/emails'
import { domains } from './modules/domains'
import { apiKeys } from './modules/apiKeys'
import { oauth } from './modules/oauth'
import { templates } from './modules/templates'
import { audiences } from './modules/audiences'
import { contacts } from './modules/contacts'
import { broadcasts } from './modules/broadcasts'
import { webhooks } from './modules/webhooks'
import { segments } from './modules/segments'
import { topics } from './modules/topics'
import { contactProperties } from './modules/contactProperties'
import { logs } from './modules/logs'
import { automations } from './modules/automations'
import { events } from './modules/events'
import { suppressions } from './modules/suppressions'
import { usage } from './modules/usage'
import { inboxes } from './modules/inboxes'

export const app = new Elysia()
  .use(emails)
  .use(domains)
  .use(apiKeys)
  .use(oauth)
  .use(templates)
  .use(audiences)
  .use(contacts)
  .use(broadcasts)
  .use(webhooks)
  .use(segments)
  .use(topics)
  .use(contactProperties)
  .use(logs)
  .use(automations)
  .use(events)
  .use(suppressions)
  .use(usage)
  .use(inboxes)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
