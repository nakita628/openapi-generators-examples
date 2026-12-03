import { Elysia } from 'elysia'
import { root } from './modules/root'
import { categories } from './modules/categories'
import { channels } from './modules/channels'
import { contentratings } from './modules/contentratings'
import { creativecommons } from './modules/creativecommons'
import { groups } from './modules/groups'
import { languages } from './modules/languages'
import { me } from './modules/me'
import { oauth } from './modules/oauth'
import { ondemand } from './modules/ondemand'
import { tags } from './modules/tags'
import { tokens } from './modules/tokens'
import { tutorial } from './modules/tutorial'
import { users } from './modules/users'
import { videos } from './modules/videos'

export const app = new Elysia()
  .use(root)
  .use(categories)
  .use(channels)
  .use(contentratings)
  .use(creativecommons)
  .use(groups)
  .use(languages)
  .use(me)
  .use(oauth)
  .use(ondemand)
  .use(tags)
  .use(tokens)
  .use(tutorial)
  .use(users)
  .use(videos)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
