import { Elysia } from 'elysia'
import { actions } from './modules/actions'
import { applications } from './modules/applications'
import { batch } from './modules/batch'
import { boards } from './modules/boards'
import { cards } from './modules/cards'
import { checklists } from './modules/checklists'
import { customfields } from './modules/customfields'
import { emoji } from './modules/emoji'
import { enterprises } from './modules/enterprises'
import { labels } from './modules/labels'
import { lists } from './modules/lists'
import { members } from './modules/members'
import { notifications } from './modules/notifications'
import { organizations } from './modules/organizations'
import { plugins } from './modules/plugins'
import { search } from './modules/search'
import { tokens } from './modules/tokens'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(actions)
  .use(applications)
  .use(batch)
  .use(boards)
  .use(cards)
  .use(checklists)
  .use(customfields)
  .use(emoji)
  .use(enterprises)
  .use(labels)
  .use(lists)
  .use(members)
  .use(notifications)
  .use(organizations)
  .use(plugins)
  .use(search)
  .use(tokens)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
