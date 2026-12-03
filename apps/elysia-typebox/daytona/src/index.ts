import { Elysia } from 'elysia'
import { config } from './modules/config'
import { apiKeys } from './modules/apiKeys'
import { organizations } from './modules/organizations'
import { regions } from './modules/regions'
import { users } from './modules/users'
import { sharedRegions } from './modules/sharedRegions'
import { sandbox } from './modules/sandbox'
import { runners } from './modules/runners'
import { toolbox } from './modules/toolbox'
import { snapshots } from './modules/snapshots'
import { preview } from './modules/preview'
import { volumes } from './modules/volumes'
import { jobs } from './modules/jobs'
import { dockerRegistry } from './modules/dockerRegistry'
import { admin } from './modules/admin'
import { webhooks } from './modules/webhooks'
import { audit } from './modules/audit'
import { objectStorage } from './modules/objectStorage'
import { health } from './modules/health'

export const app = new Elysia()
  .use(config)
  .use(apiKeys)
  .use(organizations)
  .use(regions)
  .use(users)
  .use(sharedRegions)
  .use(sandbox)
  .use(runners)
  .use(toolbox)
  .use(snapshots)
  .use(preview)
  .use(volumes)
  .use(jobs)
  .use(dockerRegistry)
  .use(admin)
  .use(webhooks)
  .use(audit)
  .use(objectStorage)
  .use(health)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
