import { Elysia } from 'elysia'
import { changes } from './modules/changes'
import { exports } from './modules/exports'
import { instances } from './modules/instances'
import { jobs } from './modules/jobs'
import { modalities } from './modules/modalities'
import { patients } from './modules/patients'
import { peers } from './modules/peers'
import { plugins } from './modules/plugins'
import { queries } from './modules/queries'
import { series } from './modules/series'
import { statistics } from './modules/statistics'
import { storageCommitment } from './modules/storageCommitment'
import { studies } from './modules/studies'
import { system } from './modules/system'
import { tools } from './modules/tools'

export const app = new Elysia()
  .use(changes)
  .use(exports)
  .use(instances)
  .use(jobs)
  .use(modalities)
  .use(patients)
  .use(peers)
  .use(plugins)
  .use(queries)
  .use(series)
  .use(statistics)
  .use(storageCommitment)
  .use(studies)
  .use(system)
  .use(tools)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
