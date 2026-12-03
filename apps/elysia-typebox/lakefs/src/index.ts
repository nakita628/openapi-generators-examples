import { Elysia } from 'elysia'
import { setupCommPrefs } from './modules/setupCommPrefs'
import { setupLakefs } from './modules/setupLakefs'
import { user } from './modules/user'
import { auth } from './modules/auth'
import { sts } from './modules/sts'
import { repositories } from './modules/repositories'
import { healthcheck } from './modules/healthcheck'
import { config } from './modules/config'
import { statistics } from './modules/statistics'
import { usageReport } from './modules/usageReport'

export const app = new Elysia()
  .use(setupCommPrefs)
  .use(setupLakefs)
  .use(user)
  .use(auth)
  .use(sts)
  .use(repositories)
  .use(healthcheck)
  .use(config)
  .use(statistics)
  .use(usageReport)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
