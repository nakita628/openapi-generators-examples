import { Elysia } from 'elysia'
import { appWebhooks } from './modules/appWebhooks'
import { webhooksJournal } from './modules/webhooksJournal'

export const app = new Elysia().use(appWebhooks).use(webhooksJournal)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
