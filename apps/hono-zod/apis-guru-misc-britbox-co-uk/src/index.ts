import { Hono } from 'hono'
import {
  accountHandler,
  authorizationHandler,
  btHandler,
  checkSubscriptionHandler,
  configHandler,
  eeHandler,
  eeBtHandler,
  itemsHandler,
  itvHandler,
  listsHandler,
  pageHandler,
  plansHandler,
  registerHandler,
  requestPasswordResetHandler,
  resetPasswordHandler,
  samsungPreviewHandler,
  schedulesHandler,
  searchHandler,
  verifyEmailHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountHandler)
  .route('/', authorizationHandler)
  .route('/', btHandler)
  .route('/', checkSubscriptionHandler)
  .route('/', configHandler)
  .route('/', eeHandler)
  .route('/', eeBtHandler)
  .route('/', itemsHandler)
  .route('/', itvHandler)
  .route('/', listsHandler)
  .route('/', pageHandler)
  .route('/', plansHandler)
  .route('/', registerHandler)
  .route('/', requestPasswordResetHandler)
  .route('/', resetPasswordHandler)
  .route('/', samsungPreviewHandler)
  .route('/', schedulesHandler)
  .route('/', searchHandler)
  .route('/', verifyEmailHandler)

export default app
