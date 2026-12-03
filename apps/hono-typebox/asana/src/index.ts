import { Hono } from 'hono'
import {
  accessRequestsHandler,
  agentsHandler,
  allocationsHandler,
  attachmentsHandler,
  batchHandler,
  budgetsHandler,
  commandHandler,
  customFieldsHandler,
  customTypesHandler,
  enumOptionsHandler,
  eventsHandler,
  exportsHandler,
  goalRelationshipsHandler,
  goalsHandler,
  jobsHandler,
  membershipsHandler,
  oooEntriesHandler,
  organizationExportsHandler,
  portfolioMembershipsHandler,
  portfoliosHandler,
  projectBriefsHandler,
  projectMembershipsHandler,
  projectPortfolioSettingsHandler,
  projectStatusesHandler,
  projectTemplatesHandler,
  projectsHandler,
  ratesHandler,
  reactionsHandler,
  recordsHandler,
  rolesHandler,
  ruleTriggersHandler,
  sectionsHandler,
  statusUpdatesHandler,
  storiesHandler,
  tablesHandler,
  tagsHandler,
  taskTemplatesHandler,
  tasksHandler,
  teamMembershipsHandler,
  teamsHandler,
  timePeriodsHandler,
  timeTrackingCategoriesHandler,
  timeTrackingEntriesHandler,
  timesheetApprovalStatusesHandler,
  userTaskListsHandler,
  usersHandler,
  webhooksHandler,
  workspaceMembershipsHandler,
  workspacesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accessRequestsHandler)
  .route('/', agentsHandler)
  .route('/', allocationsHandler)
  .route('/', attachmentsHandler)
  .route('/', batchHandler)
  .route('/', budgetsHandler)
  .route('/', commandHandler)
  .route('/', customFieldsHandler)
  .route('/', customTypesHandler)
  .route('/', enumOptionsHandler)
  .route('/', eventsHandler)
  .route('/', exportsHandler)
  .route('/', goalRelationshipsHandler)
  .route('/', goalsHandler)
  .route('/', jobsHandler)
  .route('/', membershipsHandler)
  .route('/', oooEntriesHandler)
  .route('/', organizationExportsHandler)
  .route('/', portfolioMembershipsHandler)
  .route('/', portfoliosHandler)
  .route('/', projectBriefsHandler)
  .route('/', projectMembershipsHandler)
  .route('/', projectPortfolioSettingsHandler)
  .route('/', projectStatusesHandler)
  .route('/', projectTemplatesHandler)
  .route('/', projectsHandler)
  .route('/', ratesHandler)
  .route('/', reactionsHandler)
  .route('/', recordsHandler)
  .route('/', rolesHandler)
  .route('/', ruleTriggersHandler)
  .route('/', sectionsHandler)
  .route('/', statusUpdatesHandler)
  .route('/', storiesHandler)
  .route('/', tablesHandler)
  .route('/', tagsHandler)
  .route('/', taskTemplatesHandler)
  .route('/', tasksHandler)
  .route('/', teamMembershipsHandler)
  .route('/', teamsHandler)
  .route('/', timePeriodsHandler)
  .route('/', timeTrackingCategoriesHandler)
  .route('/', timeTrackingEntriesHandler)
  .route('/', timesheetApprovalStatusesHandler)
  .route('/', userTaskListsHandler)
  .route('/', usersHandler)
  .route('/', webhooksHandler)
  .route('/', workspaceMembershipsHandler)
  .route('/', workspacesHandler)

export default app
