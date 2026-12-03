import { Elysia } from 'elysia'
import { insights } from './modules/insights'
import { jobs } from './modules/jobs'
import { me } from './modules/me'
import { organization } from './modules/organization'
import { pipeline } from './modules/pipeline'
import { project } from './modules/project'
import { schedule } from './modules/schedule'
import { user } from './modules/user'
import { workflow } from './modules/workflow'
import { org } from './modules/org'
import { owner } from './modules/owner'
import { context } from './modules/context'
import { organizations } from './modules/organizations'
import { projects } from './modules/projects'
import { deploy } from './modules/deploy'
import { webhook } from './modules/webhook'
import { otel } from './modules/otel'

export const app = new Elysia()
  .use(insights)
  .use(jobs)
  .use(me)
  .use(organization)
  .use(pipeline)
  .use(project)
  .use(schedule)
  .use(user)
  .use(workflow)
  .use(org)
  .use(owner)
  .use(context)
  .use(organizations)
  .use(projects)
  .use(deploy)
  .use(webhook)
  .use(otel)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
