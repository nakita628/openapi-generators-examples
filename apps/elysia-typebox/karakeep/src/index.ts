import { Elysia } from 'elysia'
import { bookmarks } from './modules/bookmarks'
import { lists } from './modules/lists'
import { tags } from './modules/tags'
import { highlights } from './modules/highlights'
import { users } from './modules/users'
import { assets } from './modules/assets'
import { admin } from './modules/admin'
import { backups } from './modules/backups'
import { feeds } from './modules/feeds'

export const app = new Elysia()
  .use(bookmarks)
  .use(lists)
  .use(tags)
  .use(highlights)
  .use(users)
  .use(assets)
  .use(admin)
  .use(backups)
  .use(feeds)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
