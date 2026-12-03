import { Elysia } from 'elysia'
import { root } from './modules/root'
import { apiSpecification } from './modules/apiSpecification'
import { categories } from './modules/categories'
import { changelogs } from './modules/changelogs'
import { custompages } from './modules/custompages'
import { docs } from './modules/docs'
import { errors } from './modules/errors'
import { swagger } from './modules/swagger'
import { version } from './modules/version'

export const app = new Elysia()
  .use(root)
  .use(apiSpecification)
  .use(categories)
  .use(changelogs)
  .use(custompages)
  .use(docs)
  .use(errors)
  .use(swagger)
  .use(version)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
