import { Elysia } from 'elysia'
import { artifact } from './modules/artifact'
import { exportModule } from './modules/export'
import { features } from './modules/features'
import { importModule } from './modules/import'
import { jobs } from './modules/jobs'
import { keycloak } from './modules/keycloak'
import { metrics } from './modules/metrics'
import { resources } from './modules/resources'
import { secrets } from './modules/secrets'
import { services } from './modules/services'
import { tests } from './modules/tests'

export const app = new Elysia()
  .use(artifact)
  .use(exportModule)
  .use(features)
  .use(importModule)
  .use(jobs)
  .use(keycloak)
  .use(metrics)
  .use(resources)
  .use(secrets)
  .use(services)
  .use(tests)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
