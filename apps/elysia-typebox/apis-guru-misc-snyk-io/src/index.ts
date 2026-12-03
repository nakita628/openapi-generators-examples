import { Elysia } from 'elysia'
import { group } from './modules/group'
import { monitor } from './modules/monitor'
import { org } from './modules/org'
import { orgs } from './modules/orgs'
import { reporting } from './modules/reporting'
import { test } from './modules/test'
import { user } from './modules/user'

export const app = new Elysia()
  .use(group)
  .use(monitor)
  .use(org)
  .use(orgs)
  .use(reporting)
  .use(test)
  .use(user)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
