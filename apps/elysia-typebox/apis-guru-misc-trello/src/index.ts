import { Elysia } from 'elysia'
import { actions } from './modules/actions'
import { batch } from './modules/batch'
import { boards } from './modules/boards'
import { cards } from './modules/cards'
import { checklists } from './modules/checklists'
import { labels } from './modules/labels'
import { lists } from './modules/lists'
import { members } from './modules/members'
import { notifications } from './modules/notifications'
import { organizations } from './modules/organizations'
import { search } from './modules/search'
import { sessions } from './modules/sessions'
import { tokens } from './modules/tokens'
import { types } from './modules/types'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(actions)
  .use(batch)
  .use(boards)
  .use(cards)
  .use(checklists)
  .use(labels)
  .use(lists)
  .use(members)
  .use(notifications)
  .use(organizations)
  .use(search)
  .use(sessions)
  .use(tokens)
  .use(types)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
