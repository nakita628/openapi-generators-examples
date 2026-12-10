import { Elysia } from 'elysia'
import { services } from './modules/services'
import { tests } from './modules/tests'
import { jobs } from './modules/jobs'
import { artifact } from './modules/artifact'
import { secrets } from './modules/secrets'
import { keycloak } from './modules/keycloak'
import { resources } from './modules/resources'
import { features } from './modules/features'
import { importModule } from './modules/import'
import { exportModule } from './modules/export'
import { metrics } from './modules/metrics'

export const app = new Elysia()
  .use(services)
  .use(tests)
  .use(jobs)
  .use(artifact)
  .use(secrets)
  .use(keycloak)
  .use(resources)
  .use(features)
  .use(importModule)
  .use(exportModule)
  .use(metrics)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
