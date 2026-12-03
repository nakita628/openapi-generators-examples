import { Elysia } from 'elysia'
import { atoz } from './modules/atoz'
import { categories } from './modules/categories'
import { channels } from './modules/channels'
import { clips } from './modules/clips'
import { episodes } from './modules/episodes'
import { groups } from './modules/groups'
import { home } from './modules/home'
import { programmes } from './modules/programmes'
import { regions } from './modules/regions'
import { schema } from './modules/schema'
import { search } from './modules/search'
import { searchSuggest } from './modules/searchSuggest'
import { status } from './modules/status'
import { user } from './modules/user'

export const app = new Elysia()
  .use(atoz)
  .use(categories)
  .use(channels)
  .use(clips)
  .use(episodes)
  .use(groups)
  .use(home)
  .use(programmes)
  .use(regions)
  .use(schema)
  .use(search)
  .use(searchSuggest)
  .use(status)
  .use(user)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
