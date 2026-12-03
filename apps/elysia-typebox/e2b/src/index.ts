import { Elysia } from 'elysia'
import { health } from './modules/health'
import { teams } from './modules/teams'
import { unstable } from './modules/unstable'
import { sandboxes } from './modules/sandboxes'
import { v2 } from './modules/v2'
import { snapshots } from './modules/snapshots'
import { v3 } from './modules/v3'
import { templates } from './modules/templates'
import { defaultTemplates } from './modules/defaultTemplates'
import { nodes } from './modules/nodes'
import { admin } from './modules/admin'
import { apiKeys } from './modules/apiKeys'
import { volumes } from './modules/volumes'
import { secrets } from './modules/secrets'
import { clusters } from './modules/clusters'
import { events } from './modules/events'

export const app = new Elysia()
  .use(health)
  .use(teams)
  .use(unstable)
  .use(sandboxes)
  .use(v2)
  .use(snapshots)
  .use(v3)
  .use(templates)
  .use(defaultTemplates)
  .use(nodes)
  .use(admin)
  .use(apiKeys)
  .use(volumes)
  .use(secrets)
  .use(clusters)
  .use(events)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
