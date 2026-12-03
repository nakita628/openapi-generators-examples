import { Elysia } from 'elysia'
import { collections } from './modules/collections'
import { root } from './modules/root'
import { telemetry } from './modules/telemetry'
import { metrics } from './modules/metrics'
import { healthz } from './modules/healthz'
import { livez } from './modules/livez'
import { readyz } from './modules/readyz'
import { issues } from './modules/issues'
import { cluster } from './modules/cluster'
import { quotas } from './modules/quotas'
import { aliases } from './modules/aliases'
import { snapshots } from './modules/snapshots'

export const app = new Elysia()
  .use(collections)
  .use(root)
  .use(telemetry)
  .use(metrics)
  .use(healthz)
  .use(livez)
  .use(readyz)
  .use(issues)
  .use(cluster)
  .use(quotas)
  .use(aliases)
  .use(snapshots)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
