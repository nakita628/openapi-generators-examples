import { Hono } from 'hono'
import {
  adminHandler,
  cHandler,
  categoriesHandler,
  categoriesJsonHandler,
  directoryItemsJsonHandler,
  groupsHandler,
  groupsJsonHandler,
  invitesJsonHandler,
  latestJsonHandler,
  notificationsHandler,
  notificationsJsonHandler,
  postActionsJsonHandler,
  postsHandler,
  postsJsonHandler,
  searchJsonHandler,
  sessionHandler,
  siteJsonHandler,
  tHandler,
  tagHandler,
  tagGroupsHandler,
  tagGroupsJsonHandler,
  tagsJsonHandler,
  topJsonHandler,
  topicsHandler,
  uHandler,
  uploadsHandler,
  uploadsJsonHandler,
  userActionsJsonHandler,
  userAvatarHandler,
  userBadgesHandler,
  usersHandler,
  usersJsonHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', adminHandler)
  .route('/', cHandler)
  .route('/', categoriesHandler)
  .route('/', categoriesJsonHandler)
  .route('/', directoryItemsJsonHandler)
  .route('/', groupsHandler)
  .route('/', groupsJsonHandler)
  .route('/', invitesJsonHandler)
  .route('/', latestJsonHandler)
  .route('/', notificationsHandler)
  .route('/', notificationsJsonHandler)
  .route('/', postActionsJsonHandler)
  .route('/', postsHandler)
  .route('/', postsJsonHandler)
  .route('/', searchJsonHandler)
  .route('/', sessionHandler)
  .route('/', siteJsonHandler)
  .route('/', tHandler)
  .route('/', tagHandler)
  .route('/', tagGroupsHandler)
  .route('/', tagGroupsJsonHandler)
  .route('/', tagsJsonHandler)
  .route('/', topJsonHandler)
  .route('/', topicsHandler)
  .route('/', uHandler)
  .route('/', uploadsHandler)
  .route('/', uploadsJsonHandler)
  .route('/', userActionsJsonHandler)
  .route('/', userAvatarHandler)
  .route('/', userBadgesHandler)
  .route('/', usersHandler)
  .route('/', usersJsonHandler)

export default app
