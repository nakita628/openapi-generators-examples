import { Elysia } from 'elysia'
import { industries } from './modules/industries'
import { jobtypes } from './modules/jobtypes'
import { jobs } from './modules/jobs'
import { majorprojects } from './modules/majorprojects'
import { regions } from './modules/regions'

export const app = new Elysia()
  .use(industries)
  .use(jobtypes)
  .use(jobs)
  .use(majorprojects)
  .use(regions)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
