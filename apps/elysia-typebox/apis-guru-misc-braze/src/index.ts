import { Elysia } from 'elysia'
import { campaigns } from './modules/campaigns'
import { canvas } from './modules/canvas'
import { contentBlocks } from './modules/contentBlocks'
import { email } from './modules/email'
import { events } from './modules/events'
import { feed } from './modules/feed'
import { kpi } from './modules/kpi'
import { messages } from './modules/messages'
import { segments } from './modules/segments'
import { sends } from './modules/sends'
import { sessions } from './modules/sessions'
import { subscription } from './modules/subscription'
import { templates } from './modules/templates'

export const app = new Elysia()
  .use(campaigns)
  .use(canvas)
  .use(contentBlocks)
  .use(email)
  .use(events)
  .use(feed)
  .use(kpi)
  .use(messages)
  .use(segments)
  .use(sends)
  .use(sessions)
  .use(subscription)
  .use(templates)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
