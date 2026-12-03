import { Elysia } from 'elysia'
import { employer } from './modules/employer'
import { employers } from './modules/employers'
import { healthcheck } from './modules/healthcheck'
import { jobs } from './modules/jobs'
import { journalinstruction } from './modules/journalinstruction'
import { journalinstructions } from './modules/journalinstructions'
import { permission } from './modules/permission'
import { permissions } from './modules/permissions'
import { query } from './modules/query'
import { referencedata } from './modules/referencedata'
import { report } from './modules/report'
import { reports } from './modules/reports'
import { schemas } from './modules/schemas'
import { secret } from './modules/secret'
import { secrets } from './modules/secrets'
import { template } from './modules/template'
import { templates } from './modules/templates'
import { transform } from './modules/transform'
import { transforms } from './modules/transforms'
import { user } from './modules/user'
import { users } from './modules/users'

export const app = new Elysia()
  .use(employer)
  .use(employers)
  .use(healthcheck)
  .use(jobs)
  .use(journalinstruction)
  .use(journalinstructions)
  .use(permission)
  .use(permissions)
  .use(query)
  .use(referencedata)
  .use(report)
  .use(reports)
  .use(schemas)
  .use(secret)
  .use(secrets)
  .use(template)
  .use(templates)
  .use(transform)
  .use(transforms)
  .use(user)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
