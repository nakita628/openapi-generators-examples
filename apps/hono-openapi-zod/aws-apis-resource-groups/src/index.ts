import { Hono } from 'hono'
import {
  deleteGroupHandler,
  getAccountSettingsHandler,
  getGroupHandler,
  getGroupConfigurationHandler,
  getGroupQueryHandler,
  groupResourcesHandler,
  groupsHandler,
  groupsListHandler,
  listGroupResourcesHandler,
  putGroupConfigurationHandler,
  resourcesHandler,
  ungroupResourcesHandler,
  updateAccountSettingsHandler,
  updateGroupHandler,
  updateGroupQueryHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', deleteGroupHandler)
  .route('/', getAccountSettingsHandler)
  .route('/', getGroupHandler)
  .route('/', getGroupConfigurationHandler)
  .route('/', getGroupQueryHandler)
  .route('/', groupResourcesHandler)
  .route('/', groupsHandler)
  .route('/', groupsListHandler)
  .route('/', listGroupResourcesHandler)
  .route('/', putGroupConfigurationHandler)
  .route('/', resourcesHandler)
  .route('/', ungroupResourcesHandler)
  .route('/', updateAccountSettingsHandler)
  .route('/', updateGroupHandler)
  .route('/', updateGroupQueryHandler)

export default app
