import { Elysia } from 'elysia'
import { attachments } from './modules/attachments'
import { batch } from './modules/batch'
import { customFields } from './modules/customFields'
import { enumOptions } from './modules/enumOptions'
import { events } from './modules/events'
import { goalRelationships } from './modules/goalRelationships'
import { goals } from './modules/goals'
import { jobs } from './modules/jobs'
import { organizationExports } from './modules/organizationExports'
import { portfolioMemberships } from './modules/portfolioMemberships'
import { portfolios } from './modules/portfolios'
import { projectBriefs } from './modules/projectBriefs'
import { projectMemberships } from './modules/projectMemberships'
import { projectStatuses } from './modules/projectStatuses'
import { projectTemplates } from './modules/projectTemplates'
import { projects } from './modules/projects'
import { sections } from './modules/sections'
import { statusUpdates } from './modules/statusUpdates'
import { stories } from './modules/stories'
import { tags } from './modules/tags'
import { tasks } from './modules/tasks'
import { teamMemberships } from './modules/teamMemberships'
import { teams } from './modules/teams'
import { timePeriods } from './modules/timePeriods'
import { userTaskLists } from './modules/userTaskLists'
import { users } from './modules/users'
import { webhooks } from './modules/webhooks'
import { workspaceMemberships } from './modules/workspaceMemberships'
import { workspaces } from './modules/workspaces'

export const app = new Elysia()
  .use(attachments)
  .use(batch)
  .use(customFields)
  .use(enumOptions)
  .use(events)
  .use(goalRelationships)
  .use(goals)
  .use(jobs)
  .use(organizationExports)
  .use(portfolioMemberships)
  .use(portfolios)
  .use(projectBriefs)
  .use(projectMemberships)
  .use(projectStatuses)
  .use(projectTemplates)
  .use(projects)
  .use(sections)
  .use(statusUpdates)
  .use(stories)
  .use(tags)
  .use(tasks)
  .use(teamMemberships)
  .use(teams)
  .use(timePeriods)
  .use(userTaskLists)
  .use(users)
  .use(webhooks)
  .use(workspaceMemberships)
  .use(workspaces)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
