import { Elysia } from 'elysia'
import { virtualclusters } from './modules/virtualclusters'
import { jobtemplates } from './modules/jobtemplates'
import { tags } from './modules/tags'

export const app = new Elysia().use(virtualclusters).use(jobtemplates).use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
