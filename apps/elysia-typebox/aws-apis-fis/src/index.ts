import { Elysia } from 'elysia'
import { experimenttemplates } from './modules/experimenttemplates'
import { actions } from './modules/actions'
import { experiments } from './modules/experiments'
import { targetresourcetypes } from './modules/targetresourcetypes'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(experimenttemplates)
  .use(actions)
  .use(experiments)
  .use(targetresourcetypes)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
