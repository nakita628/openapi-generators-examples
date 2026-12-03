import { Elysia } from 'elysia'
import { accessRequests } from './modules/accessRequests'
import { workspaces } from './modules/workspaces'
import { agents } from './modules/agents'
import { allocations } from './modules/allocations'
import { attachments } from './modules/attachments'
import { batch } from './modules/batch'
import { budgets } from './modules/budgets'
import { command } from './modules/command'
import { projects } from './modules/projects'
import { portfolios } from './modules/portfolios'
import { goals } from './modules/goals'
import { teams } from './modules/teams'
import { customFields } from './modules/customFields'
import { enumOptions } from './modules/enumOptions'
import { customTypes } from './modules/customTypes'
import { events } from './modules/events'
import { exports } from './modules/exports'
import { goalRelationships } from './modules/goalRelationships'
import { jobs } from './modules/jobs'
import { memberships } from './modules/memberships'
import { users } from './modules/users'
import { oooEntries } from './modules/oooEntries'
import { organizationExports } from './modules/organizationExports'
import { portfolioMemberships } from './modules/portfolioMemberships'
import { projectBriefs } from './modules/projectBriefs'
import { projectMemberships } from './modules/projectMemberships'
import { projectPortfolioSettings } from './modules/projectPortfolioSettings'
import { projectStatuses } from './modules/projectStatuses'
import { projectTemplates } from './modules/projectTemplates'
import { tasks } from './modules/tasks'
import { rates } from './modules/rates'
import { reactions } from './modules/reactions'
import { tables } from './modules/tables'
import { records } from './modules/records'
import { roles } from './modules/roles'
import { ruleTriggers } from './modules/ruleTriggers'
import { sections } from './modules/sections'
import { statusUpdates } from './modules/statusUpdates'
import { stories } from './modules/stories'
import { tags } from './modules/tags'
import { taskTemplates } from './modules/taskTemplates'
import { userTaskLists } from './modules/userTaskLists'
import { teamMemberships } from './modules/teamMemberships'
import { timePeriods } from './modules/timePeriods'
import { timeTrackingCategories } from './modules/timeTrackingCategories'
import { timeTrackingEntries } from './modules/timeTrackingEntries'
import { timesheetApprovalStatuses } from './modules/timesheetApprovalStatuses'
import { webhooks } from './modules/webhooks'
import { workspaceMemberships } from './modules/workspaceMemberships'

export const app = new Elysia()
  .use(accessRequests)
  .use(workspaces)
  .use(agents)
  .use(allocations)
  .use(attachments)
  .use(batch)
  .use(budgets)
  .use(command)
  .use(projects)
  .use(portfolios)
  .use(goals)
  .use(teams)
  .use(customFields)
  .use(enumOptions)
  .use(customTypes)
  .use(events)
  .use(exports)
  .use(goalRelationships)
  .use(jobs)
  .use(memberships)
  .use(users)
  .use(oooEntries)
  .use(organizationExports)
  .use(portfolioMemberships)
  .use(projectBriefs)
  .use(projectMemberships)
  .use(projectPortfolioSettings)
  .use(projectStatuses)
  .use(projectTemplates)
  .use(tasks)
  .use(rates)
  .use(reactions)
  .use(tables)
  .use(records)
  .use(roles)
  .use(ruleTriggers)
  .use(sections)
  .use(statusUpdates)
  .use(stories)
  .use(tags)
  .use(taskTemplates)
  .use(userTaskLists)
  .use(teamMemberships)
  .use(timePeriods)
  .use(timeTrackingCategories)
  .use(timeTrackingEntries)
  .use(timesheetApprovalStatuses)
  .use(webhooks)
  .use(workspaceMemberships)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
