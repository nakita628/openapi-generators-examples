import { Elysia } from 'elysia'
import { account } from './modules/account'
import { articles } from './modules/articles'
import { categories } from './modules/categories'
import { collections } from './modules/collections'
import { file } from './modules/file'
import { institution } from './modules/institution'
import { institutions } from './modules/institutions'
import { itemTypes } from './modules/itemTypes'
import { licenses } from './modules/licenses'
import { projects } from './modules/projects'

export const app = new Elysia()
  .use(account)
  .use(articles)
  .use(categories)
  .use(collections)
  .use(file)
  .use(institution)
  .use(institutions)
  .use(itemTypes)
  .use(licenses)
  .use(projects)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
