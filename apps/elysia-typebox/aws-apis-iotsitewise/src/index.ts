import { Elysia } from 'elysia'
import { assets } from './modules/assets'
import { timeseries } from './modules/timeseries'
import { projects } from './modules/projects'
import { properties } from './modules/properties'
import { accessPolicies } from './modules/accessPolicies'
import { assetModels } from './modules/assetModels'
import { jobs } from './modules/jobs'
import { dashboards } from './modules/dashboards'
import { _20200301 } from './modules/20200301'
import { portals } from './modules/portals'
import { configuration } from './modules/configuration'
import { logging } from './modules/logging'
import { dashboardsProjectid } from './modules/dashboardsProjectid'
import { projectsPortalid } from './modules/projectsPortalid'
import { tagsResourcearn } from './modules/tagsResourcearn'
import { tagsResourcearnTagkeys } from './modules/tagsResourcearnTagkeys'

export const app = new Elysia()
  .use(assets)
  .use(timeseries)
  .use(projects)
  .use(properties)
  .use(accessPolicies)
  .use(assetModels)
  .use(jobs)
  .use(dashboards)
  .use(_20200301)
  .use(portals)
  .use(configuration)
  .use(logging)
  .use(dashboardsProjectid)
  .use(projectsPortalid)
  .use(tagsResourcearn)
  .use(tagsResourcearnTagkeys)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
