import { Elysia } from 'elysia'
import { root } from './modules/root'
import { article } from './modules/article'
import { latestposts } from './modules/latestposts'
import { list } from './modules/list'
import { publication } from './modules/publication'
import { relatedTags } from './modules/relatedTags'
import { search } from './modules/search'
import { topWriter } from './modules/topWriter'
import { topfeeds } from './modules/topfeeds'
import { user } from './modules/user'

export const app = new Elysia()
  .use(root)
  .use(article)
  .use(latestposts)
  .use(list)
  .use(publication)
  .use(relatedTags)
  .use(search)
  .use(topWriter)
  .use(topfeeds)
  .use(user)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
