import { Elysia } from 'elysia'
import { apiRegistry } from './modules/apiRegistry'
import { apiSpecification } from './modules/apiSpecification'
import { apply } from './modules/apply'
import { categories } from './modules/categories'
import { changelogs } from './modules/changelogs'
import { custompages } from './modules/custompages'
import { docs } from './modules/docs'
import { root } from './modules/root'
import { schema } from './modules/schema'
import { version } from './modules/version'

export const app = new Elysia()
  .use(apiRegistry)
  .use(apiSpecification)
  .use(apply)
  .use(categories)
  .use(changelogs)
  .use(custompages)
  .use(docs)
  .use(root)
  .use(schema)
  .use(version)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
