import { Elysia } from 'elysia'
import { batches } from './modules/batches'
import { dumps } from './modules/dumps'
import { experimentalFeatures } from './modules/experimentalFeatures'
import { health } from './modules/health'
import { indexes } from './modules/indexes'
import { keys } from './modules/keys'
import { logs } from './modules/logs'
import { metrics } from './modules/metrics'
import { multiSearch } from './modules/multiSearch'
import { network } from './modules/network'
import { snapshots } from './modules/snapshots'
import { stats } from './modules/stats'
import { swapIndexes } from './modules/swapIndexes'
import { tasks } from './modules/tasks'
import { version } from './modules/version'

export const app = new Elysia()
  .use(batches)
  .use(dumps)
  .use(experimentalFeatures)
  .use(health)
  .use(indexes)
  .use(keys)
  .use(logs)
  .use(metrics)
  .use(multiSearch)
  .use(network)
  .use(snapshots)
  .use(stats)
  .use(swapIndexes)
  .use(tasks)
  .use(version)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
