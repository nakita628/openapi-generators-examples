import { Elysia } from 'elysia'
import { accessTokens } from './modules/accessTokens'
import { answers } from './modules/answers'
import { apps } from './modules/apps'
import { badges } from './modules/badges'
import { comments } from './modules/comments'
import { errors } from './modules/errors'
import { events } from './modules/events'
import { filters } from './modules/filters'
import { inbox } from './modules/inbox'
import { info } from './modules/info'
import { me } from './modules/me'
import { notifications } from './modules/notifications'
import { posts } from './modules/posts'
import { privileges } from './modules/privileges'
import { questions } from './modules/questions'
import { revisions } from './modules/revisions'
import { search } from './modules/search'
import { similar } from './modules/similar'
import { sites } from './modules/sites'
import { suggestedEdits } from './modules/suggestedEdits'
import { tags } from './modules/tags'
import { users } from './modules/users'

export const app = new Elysia()
  .use(accessTokens)
  .use(answers)
  .use(apps)
  .use(badges)
  .use(comments)
  .use(errors)
  .use(events)
  .use(filters)
  .use(inbox)
  .use(info)
  .use(me)
  .use(notifications)
  .use(posts)
  .use(privileges)
  .use(questions)
  .use(revisions)
  .use(search)
  .use(similar)
  .use(sites)
  .use(suggestedEdits)
  .use(tags)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
