import { initTRPC } from '@trpc/server'
import { attachmentsRouter } from './attachments'
import { batchRouter } from './batch'
import { customFieldsRouter } from './custom-fields'
import { enumOptionsRouter } from './enum-options'
import { eventsRouter } from './events'
import { goalRelationshipsRouter } from './goal-relationships'
import { goalsRouter } from './goals'
import { jobsRouter } from './jobs'
import { organizationExportsRouter } from './organization-exports'
import { portfolioMembershipsRouter } from './portfolio-memberships'
import { portfoliosRouter } from './portfolios'
import { projectBriefsRouter } from './project-briefs'
import { projectMembershipsRouter } from './project-memberships'
import { projectStatusesRouter } from './project-statuses'
import { projectTemplatesRouter } from './project-templates'
import { projectsRouter } from './projects'
import { sectionsRouter } from './sections'
import { statusUpdatesRouter } from './status-updates'
import { storiesRouter } from './stories'
import { tagsRouter } from './tags'
import { tasksRouter } from './tasks'
import { teamMembershipsRouter } from './team-memberships'
import { teamsRouter } from './teams'
import { timePeriodsRouter } from './time-periods'
import { userTaskListsRouter } from './user-task-lists'
import { usersRouter } from './users'
import { webhooksRouter } from './webhooks'
import { workspaceMembershipsRouter } from './workspace-memberships'
import { workspacesRouter } from './workspaces'

const t = initTRPC.create()

export const appRouter = t.router({
  attachments: attachmentsRouter,
  batch: batchRouter,
  customFields: customFieldsRouter,
  enumOptions: enumOptionsRouter,
  events: eventsRouter,
  goalRelationships: goalRelationshipsRouter,
  goals: goalsRouter,
  jobs: jobsRouter,
  organizationExports: organizationExportsRouter,
  portfolioMemberships: portfolioMembershipsRouter,
  portfolios: portfoliosRouter,
  projectBriefs: projectBriefsRouter,
  projectMemberships: projectMembershipsRouter,
  projectStatuses: projectStatusesRouter,
  projectTemplates: projectTemplatesRouter,
  projects: projectsRouter,
  sections: sectionsRouter,
  statusUpdates: statusUpdatesRouter,
  stories: storiesRouter,
  tags: tagsRouter,
  tasks: tasksRouter,
  teamMemberships: teamMembershipsRouter,
  teams: teamsRouter,
  timePeriods: timePeriodsRouter,
  userTaskLists: userTaskListsRouter,
  users: usersRouter,
  webhooks: webhooksRouter,
  workspaceMemberships: workspaceMembershipsRouter,
  workspaces: workspacesRouter,
})
