import { Hono } from 'hono'
import {
  accountHandler,
  activityHandler,
  emailHandler,
  emailListsHandler,
  formsHandler,
  notificationsHandler,
  recipientsHandler,
  resourcesHandler,
  sharesHandler,
  sshKeysHandler,
  usersHandler,
  webhooksHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountHandler)
  .route('/', activityHandler)
  .route('/', emailHandler)
  .route('/', emailListsHandler)
  .route('/', formsHandler)
  .route('/', notificationsHandler)
  .route('/', recipientsHandler)
  .route('/', resourcesHandler)
  .route('/', sharesHandler)
  .route('/', sshKeysHandler)
  .route('/', usersHandler)
  .route('/', webhooksHandler)

export default app
