import { Elysia } from 'elysia'
import { contentproSearch } from './modules/contentproSearch'
import { contentproSimilarText } from './modules/contentproSimilarText'
import { search } from './modules/search'
import { similar } from './modules/similar'

export const app = new Elysia()
  .use(contentproSearch)
  .use(contentproSimilarText)
  .use(search)
  .use(similar)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
