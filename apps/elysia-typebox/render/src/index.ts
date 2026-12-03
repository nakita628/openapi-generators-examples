import { Elysia } from 'elysia'
import { blueprints } from './modules/blueprints'
import { owners } from './modules/owners'
import { dedicatedIps } from './modules/dedicatedIps'
import { disks } from './modules/disks'
import { users } from './modules/users'
import { organizations } from './modules/organizations'
import { notificationSettings } from './modules/notificationSettings'
import { registrycredentials } from './modules/registrycredentials'
import { services } from './modules/services'
import { cronJobs } from './modules/cronJobs'
import { events } from './modules/events'
import { logs } from './modules/logs'
import { metricsStream } from './modules/metricsStream'
import { metrics } from './modules/metrics'
import { keyValue } from './modules/keyValue'
import { redis } from './modules/redis'
import { postgres } from './modules/postgres'
import { projects } from './modules/projects'
import { environments } from './modules/environments'
import { envGroups } from './modules/envGroups'
import { maintenance } from './modules/maintenance'
import { buildSources } from './modules/buildSources'
import { webhooks } from './modules/webhooks'
import { workflows } from './modules/workflows'
import { workflowversions } from './modules/workflowversions'
import { tasks } from './modules/tasks'
import { taskRuns } from './modules/taskRuns'
import { flows } from './modules/flows'
import { flowRuns } from './modules/flowRuns'
import { sandboxes } from './modules/sandboxes'
import { sandboxGroups } from './modules/sandboxGroups'

export const app = new Elysia()
  .use(blueprints)
  .use(owners)
  .use(dedicatedIps)
  .use(disks)
  .use(users)
  .use(organizations)
  .use(notificationSettings)
  .use(registrycredentials)
  .use(services)
  .use(cronJobs)
  .use(events)
  .use(logs)
  .use(metricsStream)
  .use(metrics)
  .use(keyValue)
  .use(redis)
  .use(postgres)
  .use(projects)
  .use(environments)
  .use(envGroups)
  .use(maintenance)
  .use(buildSources)
  .use(webhooks)
  .use(workflows)
  .use(workflowversions)
  .use(tasks)
  .use(taskRuns)
  .use(flows)
  .use(flowRuns)
  .use(sandboxes)
  .use(sandboxGroups)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
