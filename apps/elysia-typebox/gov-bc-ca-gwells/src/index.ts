import { Elysia } from 'elysia'
import { aquiferCodes } from './modules/aquiferCodes'
import { aquifers } from './modules/aquifers'
import { cities } from './modules/cities'
import { config } from './modules/config'
import { drillers } from './modules/drillers'
import { keycloak } from './modules/keycloak'
import { submissions } from './modules/submissions'
import { surveys } from './modules/surveys'
import { wells } from './modules/wells'

export const app = new Elysia()
  .use(aquiferCodes)
  .use(aquifers)
  .use(cities)
  .use(config)
  .use(drillers)
  .use(keycloak)
  .use(submissions)
  .use(surveys)
  .use(wells)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
