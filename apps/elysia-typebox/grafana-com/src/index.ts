import { Elysia } from 'elysia'
import { instances } from './modules/instances'
import { orgStackRegions } from './modules/orgStackRegions'
import { orgs } from './modules/orgs'
import { pluginsMarketplace } from './modules/pluginsMarketplace'
import { plugins } from './modules/plugins'
import { stackRegions } from './modules/stackRegions'
import { v1 } from './modules/v1'

export const app = new Elysia()
  .use(instances)
  .use(orgStackRegions)
  .use(orgs)
  .use(pluginsMarketplace)
  .use(plugins)
  .use(stackRegions)
  .use(v1)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
