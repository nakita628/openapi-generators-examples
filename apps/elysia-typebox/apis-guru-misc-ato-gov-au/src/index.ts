import { Elysia } from 'elysia'
import { businessNames } from './modules/businessNames'
import { classifications } from './modules/classifications'
import { individuals } from './modules/individuals'
import { licenses } from './modules/licenses'
import { organisations } from './modules/organisations'

export const app = new Elysia()
  .use(businessNames)
  .use(classifications)
  .use(individuals)
  .use(licenses)
  .use(organisations)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
